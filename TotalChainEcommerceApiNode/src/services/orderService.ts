import { sequelize } from "../core/config/database";
import { QueryTypes } from "sequelize";
import orderRepository from "../database/repositories/OrderRepository";
import orderDetailRepository from "../database/repositories/OrderDetailRepository";
import cartService from "./cartService";
import cartRepository from "../database/repositories/CartRepository";
import cartDetailService from "./cartDetailService";
import emailService from "./emailService";
import { emailConfig } from "../core/config/emailConfig";
import kardexService from "./kardexService";
import { OrderDTO, OrderMapper } from "../core/dtos/OrderDTO";
import { IOrderService } from "./interfaces/IOrderService";
import auditLogService from "./auditLogService";

export class OrderService implements IOrderService {
  private activeCancellations = new Set<string>();
  private activeCompletions = new Set<number>();

  async getAll(): Promise<OrderDTO[]> {
    const orders = await orderRepository.getOrders();
    return OrderMapper.toDTOList(orders);
  }

  async getById(id: number): Promise<OrderDTO | null> {
    const order = await orderRepository.getOrderWithDetails(id);
    return order ? OrderMapper.toDTO(order) : null;
  }

  async getByUserEmail(email: string): Promise<OrderDTO[]> {
    const orders = await orderRepository.getOrdersByUserEmail(email);
    return OrderMapper.toDTOList(orders);
  }

  async create(orderData: any): Promise<OrderDTO> {
    const created = await orderRepository.create({
      OrderDate: new Date(),
      PaymentMethod: orderData.PaymentMethod || "Credit Card",
      Total: orderData.Total || 0,
      UserEmail: orderData.UserEmail,
      CartId: orderData.CartId,
    });
    return OrderMapper.toDTO(created);
  }

  async delete(id: number, changedBy = "system"): Promise<boolean> {
    const oldEntity = await this.getById(id);
    if (oldEntity) {
      await auditLogService.add("Order", String(id), "Deleted", JSON.stringify(oldEntity), null, changedBy);
    }
    return await orderRepository.delete(id);
  }

  async cancelOrder(orderId: number, userEmail: string): Promise<any> {
    const cancellationKey = `${userEmail}_${orderId}`;
    if (this.activeCancellations.has(cancellationKey)) {
      return { success: false, message: "Cancellation already in progress" };
    }
    this.activeCancellations.add(cancellationKey);

    const oldOrder = await this.getById(orderId);

    const transaction = await sequelize.transaction();
    try {
      const order = await orderRepository.getById(orderId);
      if (!order) throw new Error("Order not found");
      if (order.UserEmail !== userEmail.trim().toLowerCase()) {
        throw new Error("Order does not belong to this user");
      }

      const orderDetails = await orderDetailRepository.findByOrderId(orderId);
      if (!orderDetails || orderDetails.length === 0) {
        throw new Error("Order details not found");
      }

      let cart = await cartService.getActiveCartWithDetails(userEmail);
      if (!cart) {
        cart = await cartService.create(userEmail);
      }

      await cartDetailService.removeAllDetailsFromCart(cart.IdCart, { transaction });
      await cartRepository.update(cart.IdCart, { TotalPrice: 0 }, { transaction });

      const aggregatedItems = new Map<string, { ProductId: string; Amount: number; Price: number }>();
      for (const detail of orderDetails) {
        const existing = aggregatedItems.get(detail.ProductId);
        if (existing) {
          existing.Amount += detail.Amount;
        } else {
          aggregatedItems.set(detail.ProductId, {
            ProductId: detail.ProductId,
            Amount: detail.Amount,
            Price: detail.Price,
          });
        }
      }

      for (const [, item] of aggregatedItems) {
        await cartDetailService.addCartDetail(
          { CartId: cart.IdCart, ProductId: item.ProductId, Amount: item.Amount, Price: item.Price },
          { transaction }
        );
      }

      await orderDetailRepository.model.destroy({ where: { OrderId: orderId }, transaction });
      await orderRepository.model.destroy({ where: { IdOrder: orderId }, transaction });
      await transaction.commit();

      if (oldOrder) {
        await auditLogService.add("Order", String(orderId), "Cancelled", JSON.stringify(oldOrder), null, userEmail);
      }

      return { orderId, itemsRestored: orderDetails.length, cartId: cart.IdCart };
    } catch (error) {
      await transaction.rollback();
      throw error;
    } finally {
      this.activeCancellations.delete(cancellationKey);
    }
  }

  async clearCartAfterPayment(orderId: number): Promise<void> {
    if (this.activeCompletions.has(orderId)) return;
    this.activeCompletions.add(orderId);

    const transaction = await sequelize.transaction();
    try {
      const order = await orderRepository.getById(orderId);
      if (!order) throw new Error(`Order ${orderId} not found`);
      if (order.Status === "completed") {
        await transaction.rollback();
        return;
      }
      if (!order.CartId) return;

      await cartDetailService.removeAllDetailsFromCart(order.CartId, { transaction });
      await cartRepository.update(order.CartId, { Enabled: false, TotalPrice: 0 }, { transaction });
      await orderRepository.update(orderId, { Status: "completed" }, { transaction });

      // Deduct stock and register Kardex exits for the items in the order
      const orderDetails = await orderDetailRepository.findByOrderId(orderId);
      for (const detail of orderDetails) {
        await kardexService.registerExit(detail.ProductId, detail.Amount);
      }

      await transaction.commit();

      try {
        const orderDetails = await orderDetailRepository.findByOrderId(orderId);
        const userName = order.UserEmail.split("@")[0];
        const formattedName = userName.charAt(0).toUpperCase() + userName.slice(1);

        const itemsHtml = orderDetails
          .map(
            (d: any) =>
              `<tr style="border-bottom:1px solid #eee;">
                <td style="padding:10px;"><strong>${d.Product?.Name || "Product"}</strong></td>
                <td style="padding:10px;text-align:center;">${d.Amount}</td>
                <td style="padding:10px;text-align:right;">${Number(d.Price).toFixed(2)}€</td>
                <td style="padding:10px;text-align:right;">${(Number(d.Price) * d.Amount).toFixed(2)}€</td>
              </tr>`
          )
          .join("");

        const subject = `Order Confirmation #${order.IdOrder}`;
        const emailBody = `
          <div style="font-family:Arial,sans-serif;color:#333;max-width:600px;margin:0 auto;border:1px solid #eee;padding:20px;border-radius:10px;">
            <h1 style="color:#4CAF50;text-align:center;">Order Confirmation</h1>
            <p>Dear ${formattedName},</p>
            <p>Your payment has been received and your order is now confirmed. Thank you for your purchase!</p>
            <div style="background-color:#f9f9f9;padding:15px;border-radius:5px;margin:20px 0;">
              <p style="margin:0;"><strong>Order ID:</strong> #${order.IdOrder}</p>
              <p style="margin:5px 0 0 0;"><strong>Date:</strong> ${new Date(order.OrderDate).toLocaleString()}</p>
              <p style="margin:5px 0 0 0;"><strong>Store:</strong> TotalChain E-Commerce</p>
            </div>
            <table style="width:100%;border-collapse:collapse;margin-top:20px;">
              <thead>
                <tr style="background-color:#4CAF50;color:white;">
                  <th style="padding:10px;text-align:left;">Item</th>
                  <th style="padding:10px;text-align:center;">Qty</th>
                  <th style="padding:10px;text-align:right;">Price</th>
                  <th style="padding:10px;text-align:right;">Subtotal</th>
                </tr>
              </thead>
              <tbody>${itemsHtml}</tbody>
              <tfoot>
                <tr>
                  <td colspan="3" style="padding:15px 10px;text-align:right;font-weight:bold;">Total:</td>
                  <td style="padding:15px 10px;text-align:right;font-weight:bold;color:#4CAF50;font-size:1.2em;">${Number(order.Total).toFixed(2)}€</td>
                </tr>
              </tfoot>
            </table>
            <p style="margin-top:30px;">Thank you for choosing <strong>TotalChain E-Commerce</strong>.</p>
            <hr style="border:0;border-top:1px solid #eee;margin:20px 0;" />
            <p style="font-size:0.8em;color:#999;text-align:center;">This is an automated message.</p>
          </div>`;

        await emailService.sendEmailAsync(order.UserEmail, subject, emailBody, "OrderConfirmation", order.IdOrder);
      } catch (emailError) {
        console.error("Failed to send confirmation email:", emailError);
      }

      // Check low stock after deduction
      try {
        for (const detail of orderDetails) {
          const stockResult = await sequelize.query(
            `SELECT COALESCE(SUM("Quantity"), 0) as total FROM "Stocks" WHERE "ProductId" = :productId`,
            { replacements: { productId: detail.ProductId }, type: QueryTypes.SELECT }
          );
          const currentStock = Number((stockResult[0] as any).total);
          const minStock = (detail as any).Product?.MinStock ?? 5;

          if (currentStock <= minStock) {
            const productName = (detail as any).Product?.Name || detail.ProductId;
            const subject = `Low Stock Alert: ${productName}`;
            const body = `
              <div style="font-family:Arial,sans-serif;color:#333;max-width:600px;margin:0 auto;border:1px solid #eee;padding:20px;border-radius:10px;">
                <h2 style="color:#dc3545;">Low Stock Alert</h2>
                <p>The product <strong>${productName}</strong> (ID: ${detail.ProductId}) has <strong>${currentStock}</strong> units in stock, which is at or below the minimum of <strong>${minStock}</strong>.</p>
                <p>Please restock as soon as possible.</p>
                <hr style="border:0;border-top:1px solid #eee;margin:20px 0;" />
                <p style="font-size:0.8em;color:#999;text-align:center;">This is an automated message from TotalChain E-Commerce.</p>
              </div>`;
            await emailService.sendEmailAsync(emailConfig.AdminEmail, subject, body, "LowStock", order.IdOrder);
          }
        }
      } catch (lowStockError) {
        console.error("Failed to process low stock check:", lowStockError);
      }

      await auditLogService.add("Order", String(orderId), "Completed", null, null, "system");
    } catch (error) {
      await transaction.rollback();
      throw error;
    } finally {
      this.activeCompletions.delete(orderId);
    }
  }

  async createOrderFromCart(email: string, paymentMethod = "Credit Card", changedBy = "system"): Promise<OrderDTO> {
    const transaction = await sequelize.transaction();
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const cart = await cartService.getActiveCartWithDetails(normalizedEmail);
      if (!cart) throw new Error("No active cart found");

      let cartDetails = await cartDetailService.getCartDetailsByCartId(cart.IdCart);
      if (!cartDetails || cartDetails.length === 0) throw new Error("Cart is empty");

      const calculatedTotal = cartDetails.reduce(
        (sum: number, detail: any) => sum + Number(detail.Price || 0) * (detail.Amount || 0), 0
      );
      if (calculatedTotal <= 0) throw new Error("Cart total must be greater than 0");

      const order = await orderRepository.create(
        { OrderDate: new Date(), PaymentMethod: paymentMethod, Total: calculatedTotal, UserEmail: normalizedEmail, CartId: cart.IdCart },
        { transaction }
      );

      for (const detail of cartDetails) {
        await orderDetailRepository.create(
          { OrderId: order.IdOrder, ProductId: detail.ProductId, Amount: detail.Amount, Price: Number(detail.Price) },
          { transaction }
        );
      }

      await transaction.commit();
      const orderDTO = OrderMapper.toDTO(order);
      await auditLogService.add("Order", String(order.IdOrder), "Added", null, JSON.stringify(orderDTO), changedBy);
      return orderDTO;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

export default new OrderService();

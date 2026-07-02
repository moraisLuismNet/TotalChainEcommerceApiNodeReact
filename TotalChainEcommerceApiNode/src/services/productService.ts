import { sequelize } from "../core/config/database";
import { QueryTypes } from "sequelize";
import productRepository from "../database/repositories/ProductRepository";
import emailService from "./emailService";
import { emailConfig } from "../core/config/emailConfig";
import { ProductDTO, ProductInsertDTO, ProductUpdateDTO, ProductMapper } from "../core/dtos/ProductDTO";
import { IProductService } from "./interfaces/IProductService";
import auditLogService from "./auditLogService";

export class ProductService implements IProductService {
  async getAll(): Promise<ProductDTO[]> {
    const results = await productRepository.getAllProducts();
    return ProductMapper.toDTOList(results);
  }

  async getById(id: string): Promise<ProductDTO | null> {
    const result = await productRepository.getByIdAsync(id);
    return result ? ProductMapper.toDTO(result) : null;
  }

  async getByReferenceId(referenceId: string): Promise<ProductDTO[]> {
    const results = await productRepository.getByReferenceId(referenceId);
    return ProductMapper.toDTOList(results);
  }

  async searchByName(text: string): Promise<ProductDTO[]> {
    const results = await productRepository.searchByName(text);
    return ProductMapper.toDTOList(results);
  }

  async searchByCode(code: string): Promise<ProductDTO[]> {
    const results = await productRepository.searchByCode(code);
    return ProductMapper.toDTOList(results);
  }

  async getSortedByName(ascending: boolean): Promise<ProductDTO[]> {
    const results = await productRepository.getSortedByName(ascending);
    return ProductMapper.toDTOList(results);
  }

  async create(data: ProductInsertDTO, changedBy: string = "system"): Promise<ProductDTO> {
    const refExists = await productRepository.referenceExists(data.ReferenceId);
    if (!refExists) throw new Error(`Reference with ID ${data.ReferenceId} does not exist`);

    const id = await productRepository.generateNextId();
    const created = await productRepository.create({
      Id: id,
      Code: data.Code,
      Name: data.Name,
      Description: data.Description || null,
      ImageProduct: data.ImageProduct || null,
      ReferenceId: data.ReferenceId,
      UnitPrice: data.UnitPrice,
      CostPrice: data.CostPrice,
      MinStock: data.MinStock || 5,
      IsActive: true,
    });

    if (data.InitialStock && data.InitialStock > 0) {
      const stockId = await productRepository.generateNextStockId();
      await sequelize.query(
        `INSERT INTO "Stocks" ("Id", "ProductId", "Quantity", "Warehouse", "CreatedBy", "CreatedAt", "UpdatedAt")
         VALUES (:id, :productId, :quantity, :warehouse, :createdBy, NOW(), NOW())`,
        {
          replacements: {
            id: stockId,
            productId: id,
            quantity: data.InitialStock,
            warehouse: "Main Warehouse",
            createdBy: "System",
          },
        }
      );
    }

    const full = await this.getById(created.Id);
    if (!full) throw new Error("Failed to retrieve created product");
    await auditLogService.add("Product", created.Id, "Added", null, JSON.stringify(full), changedBy);
    return full;
  }

  async update(id: string, data: ProductUpdateDTO, changedBy: string = "system"): Promise<ProductDTO | null> {
    const oldEntity = await this.getById(id);
    const transaction = await sequelize.transaction();
    try {
      const updateData: any = {};
      if (data.Code !== undefined) updateData.Code = data.Code;
      if (data.Name !== undefined) updateData.Name = data.Name;
      if (data.Description !== undefined) updateData.Description = data.Description;
      if (data.ImageProduct !== undefined) updateData.ImageProduct = data.ImageProduct;
      if (data.ReferenceId !== undefined) updateData.ReferenceId = data.ReferenceId;
      if (data.UnitPrice !== undefined) updateData.UnitPrice = data.UnitPrice;
      if (data.CostPrice !== undefined) updateData.CostPrice = data.CostPrice;
      if (data.MinStock !== undefined) updateData.MinStock = data.MinStock;
      if (data.IsActive !== undefined) updateData.IsActive = data.IsActive;

      await productRepository.update(id, updateData, { transaction });

      if (data.InitialStock !== undefined) {
        const currentTotalStock = await this.calculateTotalStock(id, transaction);
        const difference = data.InitialStock - currentTotalStock;
        if (difference !== 0) {
          const stockId = await productRepository.generateNextStockId();
          await sequelize.query(
            `INSERT INTO "Stocks" ("Id", "ProductId", "Quantity", "Warehouse", "CreatedBy", "CreatedAt", "UpdatedAt")
             VALUES (:id, :productId, :quantity, :warehouse, :createdBy, NOW(), NOW())`,
            {
              replacements: {
                id: stockId,
                productId: id,
                quantity: difference,
                warehouse: "Main Warehouse",
                createdBy: "System",
              },
              transaction,
            }
          );
        }
      }

      await transaction.commit();
      const updated = await this.getById(id);
      if (oldEntity) {
        await auditLogService.add("Product", id, "Modified", JSON.stringify(oldEntity), JSON.stringify(updated), changedBy);
      }
      return updated;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async delete(id: string, changedBy: string = "system"): Promise<boolean> {
    const oldEntity = await this.getById(id);
    const result = await productRepository.delete(id);
    if (oldEntity) {
      await auditLogService.add("Product", id, "Deleted", JSON.stringify(oldEntity), null, changedBy);
    }
    return result;
  }

  async updateStock(id: string, amount: number): Promise<{ newStock: number; product?: ProductDTO }> {
    const transaction = await sequelize.transaction();
    try {
      const product = await productRepository.getById(id, { transaction, lock: true });
      if (!product) {
        await transaction.rollback();
        throw new Error(`Product with ID ${id} not found`);
      }

      const currentTotalStock = await this.calculateTotalStock(id, transaction);
      const newStock = currentTotalStock + amount;
      if (newStock < 0) {
        await transaction.rollback();
        throw new Error("Insufficient stock available");
      }

      if (amount !== 0) {
        const stockId = await productRepository.generateNextStockId();
        await sequelize.query(
          `INSERT INTO "Stocks" ("Id", "ProductId", "Quantity", "Warehouse", "CreatedBy", "CreatedAt", "UpdatedAt")
           VALUES (:id, :productId, :quantity, :warehouse, :createdBy, NOW(), NOW())`,
          {
            replacements: {
              id: stockId,
              productId: id,
              quantity: amount,
              warehouse: "Main Warehouse",
              createdBy: "System",
            },
            transaction,
          }
        );
      }

      await transaction.commit();

      const updatedProduct = await this.getById(id);
      return { newStock, product: updatedProduct || undefined };
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  private async calculateTotalStock(productId: string, transaction?: any): Promise<number> {
    const result = await sequelize.query(
      `SELECT COALESCE(SUM("Quantity"), 0) as total FROM "Stocks" WHERE "ProductId" = :productId`,
      { replacements: { productId }, transaction, type: QueryTypes.SELECT }
    );
    return Number((result[0] as any).total);
  }
}

export default new ProductService();

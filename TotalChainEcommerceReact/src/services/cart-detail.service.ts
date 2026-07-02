import fetchAPI from "../utils/fetch-api";
import { extractData, extractItem } from "../utils/api-mapper";
import type { ICartDetail } from "../interfaces/ecommerce.interfaces";

export const cartDetailService = {
  getByEmail: async (email: string): Promise<ICartDetail[]> => {
    const response = await fetchAPI.get<unknown>(`cartdetails/${encodeURIComponent(email)}`);
    return extractData<ICartDetail>(response);
  },

  addToCart: async (email: string, productId: string, amount: number, price: number): Promise<ICartDetail> => {
    const response = await fetchAPI.post<unknown>(
      `cartdetails/add/${encodeURIComponent(email)}`,
      { ProductId: productId, Amount: amount, Price: price }
    );
    return extractItem<ICartDetail>(response);
  },

  removeFromCart: async (email: string, productId: string, amount?: number): Promise<void> => {
    let endpoint = `cartdetails/remove/${encodeURIComponent(email)}/${productId}`;
    if (amount !== undefined) {
      endpoint += `?amount=${amount}`;
    }
    await fetchAPI.post(endpoint);
  },

  updateAmount: async (email: string, productId: string, amount: number): Promise<ICartDetail> => {
    const response = await fetchAPI.put<unknown>(`carts/${encodeURIComponent(email)}/items`, { ProductId: productId, Amount: amount });
    return extractItem<ICartDetail>(response);
  },

  clearCart: async (email: string): Promise<void> => {
    await fetchAPI.delete(`carts/${encodeURIComponent(email)}/clear`);
  },
};

import type { ApiProduct } from "../types/products";

const API_URL = "https://fakestoreapi.com";

export const getProducts = async (): Promise<ApiProduct[]> => {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};

export const getProduct = async (id: number): Promise<ApiProduct> => {
  const response = await fetch(`${API_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
};
import type { ApiProduct } from "../types/products";

const apiUrl = import.meta.env.VITE_API_URL;

export async function getProducts(): Promise<ApiProduct[]> {
  const response = await fetch(`${apiUrl}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}
import type { LoginData, LoginResponse } from "../types/auth";

const API_URL = "https://fakestoreapi.com";

export async function loginUser(
  data: LoginData
): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Invalid username or password");
  }

  return response.json();
}
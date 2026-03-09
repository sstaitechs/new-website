import axios from "axios";

export const baseURL = import.meta.env.VITE_AUTH_BASE_URL || "http://localhost:8000";
export const api = axios.create({ baseURL, timeout: 10000 });

export type RegisterPayload = { name: string; email: string; password: string; phone?: string };
export type LoginPayload = { email: string; password: string };

export async function register(payload: RegisterPayload) {
  const { data } = await api.post("/register", payload);
  return data;
}

export async function login(payload: LoginPayload) {
  const { data } = await api.post("/login", payload);
  return data;
}

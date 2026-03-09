import { callApi } from "./callApi";

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface RegisterResponse {
  user: User;
  token: string;
}

/**
 * Registro de usuario.
 * POST /api/auth/register
 * Body: { name, email, password }
 */
export async function register(name: string, email: string, password: string) {
  return callApi<RegisterResponse>("POST", "/auth/register", { name, email, password });
}

/**
 * Inicio de sesión.
 * POST /api/auth/login
 * Body: { email, password }
 */
export async function login(email: string, password: string) {
  return callApi<LoginResponse>("POST", "/auth/login", { email, password });
}

/**
 * Perfil del usuario autenticado.
 * GET /api/auth/me
 * Requiere: Authorization: Bearer <token>
 */
export async function me() {
  return callApi<User>("GET", "/auth/me");
}

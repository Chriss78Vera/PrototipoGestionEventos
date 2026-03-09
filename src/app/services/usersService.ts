import { callApi } from "./callApi";

export interface UserItem {
  id: number;
  name: string;
  email: string;
  role_id: number;
  role_name: string;
  created_at: string;
}

export interface CreateUserBody {
  name: string;
  email: string;
  password: string;
  role_id: number;
}

/**
 * Lista todos los usuarios (solo admin).
 * GET /api/users
 */
export async function listUsers() {
  return callApi<UserItem[]>("GET", "/users");
}

/**
 * Crea un usuario (solo admin).
 * POST /api/users
 * Body: { name, email, password, role_id }
 */
export async function createUser(body: CreateUserBody) {
  return callApi<UserItem>("POST", "/users", body);
}

/**
 * Elimina un usuario (solo admin).
 * DELETE /api/users/:id
 */
export async function deleteUser(id: number) {
  return callApi<void>("DELETE", `/users/${id}`);
}

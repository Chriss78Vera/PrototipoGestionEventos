import { callApi } from "./callApi";

export interface Role {
  id: number;
  name: string;
}

/**
 * Lista todos los roles (solo admin).
 * GET /api/roles
 */
export async function listRoles() {
  return callApi<Role[]>("GET", "/roles");
}

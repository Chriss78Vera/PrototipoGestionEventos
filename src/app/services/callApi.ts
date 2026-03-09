import axios, { type AxiosRequestConfig, type Method } from "axios";

const baseURL = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

function getToken(): string | null {
  return localStorage.getItem("token");
}

/**
 * Cliente HTTP basado en Axios.
 * Recibe método, ruta y opcionalmente body. Añade Authorization si hay token.
 */
export async function callApi<T = unknown>(
  method: Method,
  path: string,
  body?: unknown,
  config?: Omit<AxiosRequestConfig, "method" | "url" | "data">
): Promise<{ data?: T; error?: string; status: number }> {
  const url = path.startsWith("http") ? path : `${baseURL.replace(/\/$/, "")}${path.startsWith("/") ? "" : "/"}${path}`;
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(config?.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  try {
    const res = await axios.request<T>({
      method,
      url,
      data: body,
      headers,
      ...config,
    });
    return { data: res.data, status: res.status };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const message =
        err.response?.data && typeof err.response.data === "object" && "error" in err.response.data
          ? String((err.response.data as { error: string }).error)
          : err.message;
      return { error: message, status: err.response?.status ?? 0 };
    }
    const message = err instanceof Error ? err.message : "Error de conexión";
    return { error: message, status: 0 };
  }
}

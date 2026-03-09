import { callApi } from "./callApi";

export interface Registration {
  id: string;
  event_id: number;
  status: string;
  registered_at: string;
  title?: string;
  event_date?: string;
  location?: string;
  capacity?: number;
}

/**
 * Inscribirse a un evento.
 * POST /api/registrations/events/:eventId
 * Requiere: Authorization
 */
export async function registerToEvent(eventId: number | string) {
  return callApi<Registration>("POST", `/registrations/events/${eventId}`);
}

/**
 * Cancelar inscripción a un evento.
 * DELETE /api/registrations/events/:eventId
 * Requiere: Authorization
 */
export async function cancelRegistration(eventId: number | string) {
  return callApi<void>("DELETE", `/registrations/events/${eventId}`);
}

/**
 * Lista las inscripciones del usuario actual.
 * GET /api/registrations/my
 * Requiere: Authorization
 */
export async function myRegistrations() {
  return callApi<Registration[]>("GET", "/registrations/my");
}

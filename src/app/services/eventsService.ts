import { callApi } from "./callApi";

export interface Event {
  id: number;
  title: string;
  description: string | null;
  event_date: string;
  location: string | null;
  capacity: number;
  created_by: number;
  created_at: string;
  registered_count: number;
  available_spots: number;
}

export interface CreateEventBody {
  title: string;
  description?: string;
  event_date: string;
  location?: string;
  capacity: number;
}

export interface UpdateEventBody {
  title?: string;
  description?: string;
  event_date?: string;
  location?: string;
  capacity?: number;
}

/**
 * Lista todos los eventos.
 * GET /api/events
 */
export async function listEvents() {
  return callApi<Event[]>("GET", "/events");
}

/**
 * Obtiene un evento por ID.
 * GET /api/events/:id
 */
export async function getEventById(id: number | string) {
  return callApi<Event>("GET", `/events/${id}`);
}

/**
 * Crea un evento (solo admin).
 * POST /api/events
 * Body: CreateEventBody
 */
export async function createEvent(body: CreateEventBody) {
  return callApi<Event>("POST", "/events", body);
}

/**
 * Actualiza un evento (solo admin).
 * PUT /api/events/:id
 * Body: UpdateEventBody (parcial)
 */
export async function updateEvent(id: number | string, body: UpdateEventBody) {
  return callApi<Event>("PUT", `/events/${id}`, body);
}

/**
 * Elimina un evento (solo admin).
 * DELETE /api/events/:id
 */
export async function deleteEvent(id: number | string) {
  return callApi<void>("DELETE", `/events/${id}`);
}

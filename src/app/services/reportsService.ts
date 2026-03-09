import { callApi } from "./callApi";

export interface EventReportItem {
  id: number;
  title: string;
  event_date: string;
  location: string | null;
  capacity: number;
  total_participants: number;
}

export interface Participant {
  id: string;
  user_id: number;
  name: string;
  email: string;
  registered_at: string;
}

export interface EventParticipantsReport {
  event: {
    id: number;
    title: string;
    event_date: string;
    location: string | null;
    capacity: number;
    total_participants: number;
  };
  participants: Participant[];
}

export interface ParticipantRow {
  id: string;
  user_id: number;
  name: string;
  email: string;
  registered_at: string;
  event_id: number;
  event_name: string;
}

/**
 * Reporte de todos los eventos con total de participantes (solo admin).
 * GET /api/reports/events
 */
export async function allEventsReport() {
  return callApi<EventReportItem[]>("GET", "/reports/events");
}

/**
 * Todos los participantes de todos los eventos (solo admin).
 * GET /api/reports/participants
 */
export async function allParticipants() {
  return callApi<ParticipantRow[]>("GET", "/reports/participants");
}

/**
 * Participantes de un evento (solo admin).
 * GET /api/reports/events/:eventId/participants
 */
export async function participantsByEvent(eventId: number | string) {
  return callApi<EventParticipantsReport>("GET", `/reports/events/${eventId}/participants`);
}

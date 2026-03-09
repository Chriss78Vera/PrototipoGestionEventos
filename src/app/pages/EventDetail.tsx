import React, { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Link } from "react-router";
import { Calendar, MapPin, Users, ArrowLeft, CheckCircle } from "lucide-react";
import * as eventsService from "../services/eventsService";
import * as registrationsService from "../services/registrationsService";
import type { Event } from "../services/eventsService";

export function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [registerError, setRegisterError] = useState("");

  const loadEvent = useCallback(async () => {
    if (!id) return;
    setError("");
    setRegisterError("");
    const res = await eventsService.getEventById(id);
    if (res.error) {
      setError("Inténtelo más tarde.");
      setEvent(null);
    } else if (res.data) {
      setEvent(res.data);
    }
    setLoading(false);
  }, [id]);

  const checkMyRegistration = useCallback(async () => {
    const res = await registrationsService.myRegistrations();
    if (res.data && id) {
      const found = res.data.some((r) => String(r.event_id) === String(id));
      setIsRegistered(found);
    }
  }, [id]);

  useEffect(() => {
    loadEvent();
  }, [loadEvent]);

  useEffect(() => {
    if (event && !loading) checkMyRegistration();
  }, [event, loading, checkMyRegistration]);

  const handleRegister = async () => {
    if (!id || !event) return;
    setRegisterError("");
    setRegistering(true);
    const res = await registrationsService.registerToEvent(id);
    setRegistering(false);
    if (res.error) {
      setRegisterError(res.error);
      return;
    }
    setIsRegistered(true);
    loadEvent();
  };

  if (!id) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-600">Evento no encontrado.</p>
          <Link to="/events" className="text-blue-600 hover:text-blue-700">
            Volver a eventos
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto text-center text-gray-500">Cargando…</div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-600 mb-4">{error || "No hay datos registrados."}</p>
          <Link to="/events" className="text-blue-600 hover:text-blue-700">
            Volver a eventos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <button
          type="button"
          onClick={() => navigate("/events")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver a Eventos</span>
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8">
            <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
            <p className="text-blue-100">{event.description ?? "—"}</p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Fecha del Evento</h3>
                  <p className="text-gray-600">
                    {new Date(event.event_date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Ubicacion del Evento</h3>
                  <p className="text-gray-600">{event.location ?? "—"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Capacidad del Evento</h3>
                  <p className="text-gray-600">{event.capacity} total lugares</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Lugares Disponibles</h3>
                  <p className="text-gray-600">{event.available_spots} lugares disponibles</p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Progreso de Inscripciones</span>
                <span className="font-medium text-gray-900">
                  {event.registered_count} / {event.capacity} inscritos
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{
                    width: `${event.capacity > 0 ? (event.registered_count / event.capacity) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            {registerError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {registerError}
              </div>
            )}

            {isRegistered ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-green-900">Inscripcion Exitosa!</p>
                  <p className="text-sm text-green-700">Ya estás inscrito en este evento.</p>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleRegister}
                disabled={event.available_spots === 0 || registering}
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  event.available_spots === 0 || registering
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {registering
                  ? "Inscribiéndose…"
                  : event.available_spots === 0
                    ? "Evento Lleno"
                    : "Inscribirse en el Evento"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Plus, Trash2, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import * as usersService from "../services/usersService";
import * as rolesService from "../services/rolesService";
import type { Role } from "../services/rolesService";
import type { UserItem } from "../services/usersService";

export function AdminUsers() {
  const navigate = useNavigate();
  const { user: authUser, isAuthenticated, loading: authLoading } = useAuth();
  const [users, setUsers] = useState<UserItem[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role_id: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const isAdmin = authUser?.role === "admin" || authUser?.role === "administrador" || (authUser as { role_id?: number })?.role_id === 1;

  const loadUsers = useCallback(async () => {
    const res = await usersService.listUsers();
    if (res.error) {
      setError(res.error);
      setUsers([]);
    } else if (res.data) {
      setUsers(res.data);
      setError("");
    }
  }, []);

  const loadRoles = useCallback(async () => {
    const res = await rolesService.listRoles();
    if (res.error) {
      setError((e) => (e ? e + " " : "") + res.error);
    } else if (res.data) {
      setRoles(res.data);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && (!isAuthenticated || !isAdmin)) {
      navigate(isAuthenticated ? "/admin" : "/", { replace: true });
      return;
    }
    if (!isAdmin) return;
    setLoading(true);
    Promise.all([loadUsers(), loadRoles()]).finally(() => setLoading(false));
  }, [authLoading, isAuthenticated, isAdmin, navigate, loadUsers, loadRoles]);

  useEffect(() => {
    if (roles.length > 0 && !formData.role_id) {
      setFormData((f) => ({ ...f, role_id: String(roles[0].id) }));
    }
  }, [roles]);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const roleId = parseInt(formData.role_id, 10);
    if (!formData.name.trim() || !formData.email.trim() || !formData.password || isNaN(roleId)) {
      setError("Completa nombre, email, contraseña y rol.");
      return;
    }
    setSubmitting(true);
    const res = await usersService.createUser({
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
      role_id: roleId,
    });
    setSubmitting(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    setSuccess("Usuario creado correctamente.");
    setFormData((f) => ({ ...f, name: "", email: "", password: "", role_id: roles[0] ? String(roles[0].id) : f.role_id || "" }));
    setShowCreateForm(false);
    loadUsers();
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Eliminar este usuario? Esta acción no se puede deshacer.")) return;
    setError("");
    setDeletingId(id);
    const res = await usersService.deleteUser(id);
    setDeletingId(null);
    if (res.error) {
      setError(res.error);
      return;
    }
    setSuccess("Usuario eliminado.");
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (authLoading || (!isAdmin && isAuthenticated)) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-gray-500">Cargando…</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestión de usuarios</h1>
            <p className="text-gray-600">Crear y eliminar usuarios. Asignar roles.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            <span>{showCreateForm ? "Ocultar formulario" : "Nuevo usuario"}</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
            {success}
          </div>
        )}

        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Crear usuario
            </h2>
            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nombre completo"
                    required
                    disabled={submitting}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="usuario@ejemplo.com"
                    required
                    disabled={submitting}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Contraseña
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="••••••••"
                    required
                    minLength={4}
                    disabled={submitting}
                  />
                </div>
                <div>
                  <label htmlFor="role_id" className="block text-sm font-medium text-gray-700 mb-2">
                    Rol
                  </label>
                  <select
                    id="role_id"
                    name="role_id"
                    value={formData.role_id}
                    onChange={handleChange}
                    className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    disabled={submitting}
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name === "admin" ? "Administrador" : r.name === "student" ? "Estudiante" : r.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-60"
                >
                  {submitting ? "Creando…" : "Crear usuario"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="bg-gray-200 text-gray-700 px-6 py-2.5 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex flex-col gap-1">
            <h2 className="text-xl font-bold text-gray-900">Usuarios</h2>
            <p className="text-sm text-gray-500">
              Solo puedes eliminar a otros usuarios. No puedes eliminarte a ti mismo.
            </p>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-500">Cargando usuarios…</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nombre
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rol
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha registro
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{u.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            u.role_name === "admin" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {u.role_name === "admin" ? "Administrador" : u.role_name === "student" ? "Estudiante" : u.role_name}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(u.created_at).toLocaleDateString("es")}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          type="button"
                          onClick={() => handleDelete(u.id)}
                          disabled={deletingId === u.id || u.id === authUser?.id}
                          className="text-red-600 hover:text-red-900 disabled:opacity-50"
                          title={u.id === authUser?.id ? "No puedes eliminarte a ti mismo" : "Eliminar"}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!loading && users.length === 0 && (
            <div className="p-8 text-center text-gray-500">No hay usuarios registrados.</div>
          )}
        </div>
      </div>
    </div>
  );
}

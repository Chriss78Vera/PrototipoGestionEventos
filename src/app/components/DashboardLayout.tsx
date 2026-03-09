import React from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Calendar, Users, LogOut, LayoutDashboard, UserCog } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Footer } from "./Footer";

export function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const isAdmin = location.pathname.startsWith("/admin");

  const studentNavItems = [
    { path: "/events", icon: Calendar, label: "Eventos" },
  ];

  const adminNavItems = [
    { path: "/admin", icon: LayoutDashboard, label: "Administrador de Eventos" },
    { path: "/admin/participants", icon: Users, label: "Reporte de Participantes" },
    { path: "/admin/users", icon: UserCog, label: "Gestion de Usuarios" },
  ];

  const navItems = isAdmin ? adminNavItems : studentNavItems;

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="flex flex-1 min-h-0">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-200 flex justify-center">
          <img
            src="https://redi.cedia.edu.ec/members/UISRAEL.png"
            alt="UISRAEL"
            className="h-20 w-auto"
          />
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/", { replace: true });
            }}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
      </div>
      <Footer />
    </div>
  );
}

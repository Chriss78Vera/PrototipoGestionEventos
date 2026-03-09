import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { EventsList } from "./pages/EventsList";
import { EventDetail } from "./pages/EventDetail";
import { AdminDashboard } from "./pages/AdminDashboard";
import { AdminUsers } from "./pages/AdminUsers";
import { ParticipantsReport } from "./pages/ParticipantsReport";
import { DashboardLayout } from "./components/DashboardLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/events",
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: EventsList,
      },
      {
        path: ":id",
        Component: EventDetail,
      },
    ],
  },
  {
    path: "/admin",
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: AdminDashboard,
      },
      {
        path: "participants",
        Component: ParticipantsReport,
      },
      {
        path: "users",
        Component: AdminUsers,
      },
    ],
  },
]);

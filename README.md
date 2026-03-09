# Eventos Universitarios – Frontend

Frontend del sistema de gestión de eventos universitarios. Aplicación React que consume la API del backend y ofrece vistas para **estudiantes** (eventos, inscripciones) y **administradores** (eventos, usuarios, reportes).

---

## Autores

- **Jordan Paillacho**
- **Cristhian Tenorio**
- **Christopher Vera**
- **Lenin Simaliza**

**Grupo 3 – Administración de Proyectos de Tecnología**

---

## Herramientas utilizadas

| Categoría   | Herramienta        | Uso principal                          |
|------------|--------------------|----------------------------------------|
| Framework  | **React**          | Interfaz de usuario y componentes      |
| Build      | **Vite**           | Bundling, dev server, HMR              |
| Navegación | **React Router**   | Rutas y protección por rol             |
| HTTP       | **Axios**          | Llamadas a la API (servicios)          |
| Estilos    | **Tailwind CSS**   | Utilidades y diseño responsive         |
| Iconos     | **Lucide React**   | Iconografía en la UI                   |
| UI         | **Radix UI**       | Componentes accesibles (dialog, select, etc.) |
| Lenguaje   | **TypeScript**     | Tipado estático (según configuración)  |

Otras dependencias del proyecto: React Hook Form, date-fns, recharts, entre otras (ver `package.json`).

---

## Arquitectura del proyecto

Se sigue una estructura por **capas y responsabilidades**:

```
gestion_eventos_front/
├── public/                 # Assets estáticos
├── src/
│   ├── app/
│   │   ├── components/     # Componentes reutilizables
│   │   │   ├── ui/         # Componentes de UI base (Radix, etc.)
│   │   │   ├── DashboardLayout.tsx
│   │   │   └── Footer.tsx
│   │   ├── context/        # Estado global
│   │   │   └── AuthContext.tsx
│   │   ├── pages/          # Páginas / vistas por ruta
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── EventsList.tsx
│   │   │   ├── EventDetail.tsx
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── AdminUsers.tsx
│   │   │   └── ParticipantsReport.tsx
│   │   ├── services/      # Llamadas a la API
│   │   │   ├── callApi.ts
│   │   │   ├── authService.ts
│   │   │   ├── eventsService.ts
│   │   │   ├── registrationsService.ts
│   │   │   ├── reportsService.ts
│   │   │   ├── usersService.ts
│   │   │   └── rolesService.ts
│   │   ├── App.tsx
│   │   └── routes.tsx
│   ├── styles/             # Estilos globales
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.*
└── tsconfig.json
```

### Capas

- **Pages:** Pantallas asociadas a rutas; orquestan componentes y servicios.
- **Components:** UI reutilizable (layout, footer, formularios, tablas).
- **Context:** Estado global (por ejemplo `AuthContext` para usuario y token).
- **Services:** Comunicación con el backend (axios/callApi); un archivo por dominio (auth, events, registrations, reports, users, roles).

El flujo de datos es: **Page → Service (API) → Backend**; el token se envía en las peticiones autenticadas desde `callApi` usando `localStorage`.

---

## Requisitos

- **Node.js** 18+
- **npm** o **pnpm** (según el proyecto)
- Backend de Eventos Universitarios en ejecución (ver documentación del backend)

---

## Configuración

1. **Clonar o abrir el proyecto** y en la raíz del front ejecutar:

   ```bash
   npm install
   ```

2. **Variables de entorno:** Crear `.env` en la raíz del front (o copiar desde `.env.example` si existe):

   ```env
   VITE_API_URL=http://localhost:4000/api
   ```

   Ajustar la URL si el backend corre en otro host o puerto.

---

## Scripts

| Comando       | Descripción                    |
|---------------|--------------------------------|
| `npm run dev` | Servidor de desarrollo (Vite) |
| `npm run build` | Build de producción           |

Por defecto el dev server corre en `http://localhost:5173`.

---

## Rutas principales

- `/` – Login  
- `/register` – Registro  
- `/events` – Listado de eventos (estudiante)  
- `/events/:id` – Detalle e inscripción (estudiante)  
- `/admin` – Dashboard de eventos (admin)  
- `/admin/users` – Gestión de usuarios (admin)  
- `/admin/participants` – Reporte de participantes (admin)  

El menú lateral (sidebar) y la redirección tras el login dependen del rol (admin / estudiante).

---

## Licencia y créditos

© Grupo 3 - Administración de Proyectos de Tecnología.  
Proyecto académico – Eventos Universitarios.

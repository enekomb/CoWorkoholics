# CoWorkoholics 🏢

[![License: ISC](https://img.shields.io/badge/License-ISC_2026-blue.svg)](https://opensource.org/licenses/ISC)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.16-000000.svg?logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-17.0.2-61DAFB.svg?logo=react&logoColor=black)](https://reactjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748.svg?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57.svg?logo=sqlite&logoColor=white)](https://www.sqlite.org/)

> **CoWorkoholics** is a full‑stack coworking space management platform for real-time room booking, calendar-based scheduling, and visual floor‑plan exploration.

_Live demo: Coming soon._

---

## 📘 Project Description

**CoWorkoholics** centralizes booking, availability, and event management for coworking spaces into a single product experience.  
It combines a React SPA with a Node.js/Express API and a relational schema powered by Prisma + SQLite to deliver real-time availability, visual room selection, and calendar-driven workflows.

---

## ✨ Key Features

- **Interactive Room Booking**: Visual floor plan with real-time room availability.
- **Smart Calendar**: Monthly calendar with drag-and-drop style event management.
- **Real-Time Availability**: Color-coded room status (available/occupied).
- **Event Management**: Create, view, and delete booking events, including optional Zoom links.
- **User Authentication**: Google Sign-In integration for a frictionless login flow.
- **Responsive UI**: Mobile-friendly layout using Bootstrap 4 and custom CSS.
- **Monorepo Developer Experience**: One command to install, migrate, seed, and start the whole stack.

---

## 🛠️ Tech Stack

- **Frontend**
  - **Framework**: React 17.0.2 with React Router v6
  - **Calendars**: FullCalendar, Syncfusion EJ2, React DatePicker
  - **UI Components**: React Modal, React Responsive Carousel
  - **Styling**: Bootstrap 4, custom CSS modules
  - **Authentication**: Google Sign-In
  - **Notifications**: SweetAlert2

- **Backend**
  - **Runtime**: Node.js 18+ with Express 4.16
  - **Database**: SQLite 3 with Prisma ORM 5.22
  - **Security**: Helmet, CORS
  - **Logging**: Morgan
  - **Dev Tooling**: Nodemon, `concurrently`

- **Database Model (High Level)**
  - `User → Events` (1:N)
  - `Room → Events` (1:N)
  - `Event (id, title, start, end, room, zoom, userId, roomId)`

---

## 🚀 Getting Started

### ✅ Prerequisites

- **Node.js** 18+ (tested with Node v24)
- **npm**
- **Git**

> **Node v24 compatibility**: `react-scripts@4.0.3` requires `NODE_OPTIONS=--openssl-legacy-provider`.  
> All React scripts are already configured with this flag.

### ⚡ One-Command Setup (Recommended)

For a clean end-to-end setup (install, migrate, seed, run):

```bash
npm run quick-start
```

This will:
1. Clean the npm cache.
2. Install root, API, and client dependencies.
3. Generate the Prisma client.
4. Run database migrations.
5. Seed the database with sample data.
6. Start both the API and client dev servers.

### 🧩 Manual Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/enekomb/CoWorkoholics.git
   cd CoWorkoholics
   ```

2. **Install all dependencies**

   ```bash
   npm run install-all
   ```

3. **Configure environment variables**

   ```bash
   # Default values are already provided in api/.env
   cat api/.env
   ```

   Default SQLite configuration:

   ```env
   DATABASE_URL="file:./dev.db"
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:3000
   ```

4. **Initialize and seed the database**

   ```bash
   npm run db:init    # Generate Prisma client and run migrations
   npm run db:seed    # Seed with sample data
   ```

5. **Start the development servers**

   ```bash
   npm run dev
   ```

   This runs:
   - API at `http://localhost:5000`
   - React client at `http://localhost:3000`

---

## 🧩 Monorepo Scripts

The root `package.json` exposes a set of scripts to orchestrate the API and client:

| **Command**           | **Description**                                                                 |
|-----------------------|---------------------------------------------------------------------------------|
| `npm run quick-start` | Clean cache, install deps, init DB, seed, and start the full stack             |
| `npm run setup`       | Install all dependencies and initialize the database                           |
| `npm run setup-api`   | Install API deps, generate Prisma client, run migrations, and seed data        |
| `npm run setup-client`| Install client deps with deprecation flags                                     |
| `npm run install-all` | Install dependencies for root, API, and client                                 |
| `npm run dev`         | Run API and client concurrently in development                                 |
| `npm run db:init`     | Generate Prisma client and apply migrations                                    |
| `npm run db:seed`     | Seed the database with sample data                                             |
| `npm run db:migrate`  | Run Prisma migrations in development mode                                      |
| `npm run db:studio`   | Open Prisma Studio for inspecting and editing the database                     |

**API local scripts**

```bash
cd api
npm start       # Start the API server with nodemon
npm run db:seed # Seed the database with sample data
```

**Client local scripts**

```bash
cd client
npm start       # Start the React dev server
npm run build   # Build for production
npm test        # Run tests
```

---

## 🔭 Future Enhancements

- **Multi-site support**: Manage multiple coworking locations from a single dashboard.
- **Advanced analytics**: Utilization heatmaps, revenue per room, and booking conversion funnels.
- **Role-based access control**: Separate permissions for admins, operators, and members.
- **Deeper integrations**: Calendar sync (Google/Microsoft), webhooks for CRM and billing systems.
- **Production-ready security hardening**: Rate limiting, audit logging, and stricter CORS policies.

---

## 📝 License

This project is licensed under the **ISC License (2026)**.  
See the `LICENSE` file in this repository for full details.

---

## 🌐 Other Projects & Portfolio

- **ComicSants** – Internal POS and inventory management system for hobby stores:  
  `https://github.com/enekomb/ComicSants`
- **GitHub Portfolio** – Explore more projects and case studies:  
  `https://github.com/enekomb`

---

**Made with ❤️ as part of the CoWorkoholics product suite.**

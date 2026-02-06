# CoWorkoholics 🏢

> A modern, full-stack coworking space management platform with real-time room booking and calendar features

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-17.0-blue.svg)](https://reactjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748.svg)](https://www.prisma.io/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57.svg)](https://www.sqlite.org/)

## ✨ Features

- **Interactive Room Booking**: Visual floor plan with real-time room availability
- **Smart Calendar**: Full-featured calendar view with drag-and-drop event management
- **Real-Time Availability**: Color-coded room status (available/occupied)
- **Event Management**: Create, view, and delete booking events with Zoom integration
- **User Authentication**: Google Sign-In integration
- **Responsive Design**: Mobile-friendly interface with Bootstrap 4

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 17.0.2 with React Router v6
- **Calendar Libraries**: FullCalendar, Syncfusion EJ2, React DatePicker
- **UI Components**: React Modal, React Carousel
- **Styling**: Bootstrap 4, Custom CSS
- **Authentication**: Google Sign-In
- **Notifications**: SweetAlert2

### Backend
- **Runtime**: Node.js with Express.js 4.16
- **Database**: SQLite with Prisma ORM 5.22
- **Security**: Helmet, CORS
- **Logging**: Morgan
- **Dev Tools**: Nodemon

### Database Schema
```prisma
User → Events (1:N)
Room → Events (1:N)
Event (id, title, start, end, room, zoom, userId, roomId)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/enekomb/CoWorkoholics.git
   cd CoWorkoholics
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cp api/.env.example api/.env
   # Edit api/.env if needed (default values work for local development)
   ```

4. **Initialize the database**
   ```bash
   npm run db:seed
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - API server at `http://localhost:5000`
   - React client at `http://localhost:3000`

6. **Open your browser**
   Navigate to `http://localhost:3000` to see the application

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run install-all` | Install dependencies for root, API, and client |
| `npm run dev` | Run both API and client concurrently |
| `npm run db:seed` | Seed the database with sample data |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:studio` | Open Prisma Studio to view/edit database |

### API Scripts
```bash
cd api
npm start       # Start API server with nodemon
npm run db:seed # Seed database
```

### Client Scripts
```bash
cd client
npm start       # Start React dev server
npm run build   # Build for production
npm test        # Run tests
```

## 🏗️ Project Structure

```
CoWorkoholics/
├── api/                    # Express backend
│   ├── routes/            # API endpoints
│   │   ├── events.js     # Event CRUD operations
│   │   ├── rooms.js      # Room management
│   │   └── users.js      # User management
│   ├── prisma/           # Database configuration
│   │   ├── schema.prisma # Database schema
│   │   ├── seed.js       # Sample data seeding
│   │   └── migrations/   # Migration history
│   ├── app.js            # Express app configuration
│   └── bin/www           # Server entry point
├── client/                # React frontend
│   ├── src/
│   │   ├── pages/        # Route components
│   │   │   ├── home.js
│   │   │   ├── calendar.js
│   │   │   ├── events.js
│   │   │   ├── rooms-map.js
│   │   │   ├── availableRooms.js
│   │   │   └── about.js
│   │   ├── components/   # Reusable components
│   │   ├── images/       # Assets
│   │   └── stylesheets/  # CSS files
│   └── public/
│       └── index.html    # HTML template
├── package.json          # Root workspace configuration
└── README.md            # This file
```

## 🎯 Usage

### Booking a Room

1. Navigate to the **Map** page
2. Click on any room to view details
3. Select start and end times
4. (Optional) Add a Zoom meeting link
5. Click "Book" to confirm

### Viewing Bookings

1. Go to the **Calendar** page
2. View all bookings in a monthly calendar view
3. Click on any event to see details or delete

### Checking Availability

1. Visit the **Available Rooms** page
2. See real-time room status:
   - 🟢 Green = Available
   - 🔴 Red = Occupied

## 💡 Technical Challenges & Solutions

### Challenge 1: NoSQL to SQL Migration

**Problem**: The original application used MongoDB Atlas, which lacked relational integrity and made it difficult to manage relationships between users, rooms, and events.

**Solution**: Migrated to SQLite with Prisma ORM
- **Benefits**:
  - Type-safe database queries with Prisma Client
  - Automatic migrations with version control
  - Better data integrity with foreign key constraints
  - Improved query performance with indexed relationships
  - Zero-cost database for development and testing

- **Migration Strategy**:
  1. Analyzed MongoDB collections and document structures
  2. Designed normalized SQL schema with proper relationships
  3. Created Prisma schema with User, Room, and Event models
  4. Implemented relational queries (1:N relationships)
  5. Updated all API routes to use async/await with Prisma
  6. Created seed script for sample data generation

### Challenge 2: Legacy Code Modernization

**Problem**: Mixed Spanish/English naming, numerous console.log statements, and callback-based MongoDB queries.

**Solution**:
- Standardized all code to English
- Removed debug console.log statements
- Refactored callbacks to async/await for better readability
- Added proper error handling with try/catch blocks

### Challenge 3: Monorepo Development Experience

**Problem**: Separate frontend and backend required running multiple terminals and manual dependency management.

**Solution**: Implemented monorepo tooling
- Root `package.json` with unified scripts
- `concurrently` for simultaneous dev server execution
- Single command (`npm run dev`) to start entire stack
- Consistent environment variable management

## 🔒 Security

- **Helmet**: Protection against common vulnerabilities (XSS, clickjacking, etc.)
- **CORS**: Configured with whitelist for trusted origins
- **Environment Variables**: Sensitive data stored in `.env` files (gitignored)
- **Input Validation**: Proper parsing and validation of user input
- **SQL Injection Protection**: Prisma ORM with parameterized queries

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

Copyright (c) 2026 CoWorkoholics Team

## 🙏 Acknowledgments

- Original concept by enekomb
- Database migration inspired by modern ORM best practices
- UI design influenced by contemporary coworking platforms

---

**Made with ❤️ by the CoWorkoholics Team**

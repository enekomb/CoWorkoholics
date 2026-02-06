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
- Node.js 18+ and npm (Tested with Node v24)
- Git

> **⚠️ Node v24 Compatibility**: This project uses legacy React Scripts (v4.0.3) which requires the `--openssl-legacy-provider` flag. This has been configured automatically in the scripts.

### One-Command Setup (Recommended for Node v24)

For a complete clean setup from scratch:
```bash
npm run quick-start
```

This single command will:
1. Clean npm cache
2. Install all dependencies (root, API, client)
3. Generate Prisma client
4. Run database migrations
5. Seed the database with sample data
6. Start both API and client servers

### Manual Installation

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
   # The .env file is already created with default values
   # To customize, edit api/.env if needed
   cat api/.env  # View current configuration
   ```

   Default SQLite configuration in `api/.env`:
   ```env
   DATABASE_URL="file:./dev.db"
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:3000
   ```

4. **Initialize the database**
   ```bash
   npm run db:init    # Generate Prisma client and run migrations
   npm run db:seed    # Seed with sample data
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
| `npm run quick-start` | **[NEW]** Complete setup: clean cache, install deps, init DB, seed, and start |
| `npm run setup` | Install all dependencies and initialize database |
| `npm run setup-api` | **[NEW]** Setup API: install deps, init DB, seed |
| `npm run setup-client` | **[NEW]** Setup client: install deps with OpenSSL fix |
| `npm run install-all` | Install dependencies for root, API, and client |
| `npm run dev` | Run both API and client concurrently |
| `npm run db:init` | **[NEW]** Generate Prisma client and run migrations |
| `npm run db:seed` | Seed the database with sample data |
| `npm run db:migrate` | Run Prisma migrations in development mode |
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

### Challenge 4: Node.js v24 Compatibility

**Problem**: Node.js v24 uses OpenSSL 3.0 which is incompatible with Webpack 4 (used in react-scripts 4.0.3), causing `ERR_OSSL_EVP_UNSUPPORTED` errors.

**Solution**: 
- Added `NODE_OPTIONS=--openssl-legacy-provider` to all React scripts
- Configured cross-platform compatibility for Linux/WSL/Mac
- Maintained legacy dependency versions to avoid breaking changes
- Created automated setup scripts to simplify installation

## 🔧 Troubleshooting

### Issue 1: `Environment variable not found: DATABASE_URL`

**Cause**: Prisma cannot find the `.env` file or DATABASE_URL variable.

**Solution**:
```bash
# Ensure .env file exists in api/ directory
ls -la api/.env

# If missing, the file has been created with default values:
# DATABASE_URL="file:./dev.db"

# Initialize database before seeding
npm run db:init
npm run db:seed
```

### Issue 2: `ERR_OSSL_EVP_UNSUPPORTED` on React Start

**Cause**: Node.js v24 uses OpenSSL 3.0 which is incompatible with Webpack 4.

**Solution**: Already fixed in `client/package.json`. The start script now includes:
```json
"start": "NODE_OPTIONS=--openssl-legacy-provider react-scripts start"
```

To apply manually for a single session (Linux/WSL):
```bash
export NODE_OPTIONS=--openssl-legacy-provider
npm run dev
```

### Issue 3: Prisma Client Not Generated

**Cause**: Prisma client needs to be generated after installation.

**Solution**:
```bash
cd api
npx prisma generate
npx prisma migrate deploy  # or: npx prisma migrate dev
```

### Issue 4: Database File Doesn't Exist

**Cause**: SQLite database file hasn't been created yet.

**Solution**:
```bash
# Run migrations to create the database file
npm run db:init

# Then seed with sample data
npm run db:seed
```

### Issue 5: Port Already in Use

**Cause**: Another process is using port 3000 or 5000.

**Solution**:
```bash
# Find and kill the process using the port
lsof -ti:3000 | xargs kill -9  # For React
lsof -ti:5000 | xargs kill -9  # For API

# Or change ports in .env files
```

### Issue 6: npm Deprecation Warnings

**Cause**: Legacy dependencies with deprecated packages.

**Solution**: Use the `quick-start` script which includes `--no-deprecation`:
```bash
npm run quick-start
```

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

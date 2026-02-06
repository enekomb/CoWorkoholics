# CoWorkoholics Setup Guide

This guide provides detailed setup instructions, especially for Node.js v24 and legacy dependency environments (WSL/Linux/Mac).

## Quick Setup (One Command)

For the fastest setup, use our automated script:

```bash
npm run quick-start
```

This will:
1. Clean npm cache
2. Install dependencies (root, API, client)
3. Generate Prisma client
4. Run database migrations
5. Seed database with sample data
6. Start both servers

⏱️ Estimated time: 3-5 minutes

## Manual Step-by-Step Setup

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install API dependencies
cd api && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Configure Environment Variables

The `.env` file has been created in `/api` with default values:

```env
DATABASE_URL="file:./dev.db"
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

To customize, edit `api/.env`:

```bash
nano api/.env  # or use your preferred editor
```

### 3. Initialize Database

```bash
# From project root
npm run db:init

# Or manually from api directory
cd api
npx prisma generate        # Generate Prisma Client
npx prisma migrate deploy  # Apply migrations
```

This will:
- Generate the Prisma Client
- Create the SQLite database file (`dev.db`)
- Run all pending migrations

### 4. Seed Database

```bash
# From project root
npm run db:seed

# Or manually from api directory
cd api
npm run db:seed
```

This populates the database with:
- 3 sample users
- 6 meeting rooms
- 4 sample events

### 5. Start Development Servers

```bash
# From project root
npm run dev
```

This starts:
- **API Server**: http://localhost:5000
- **React Client**: http://localhost:3000

## Node.js v24 Compatibility

### OpenSSL Legacy Provider

Node.js v24 uses OpenSSL 3.0, which breaks compatibility with Webpack 4 (used by react-scripts 4.0.3). This has been fixed automatically by adding `NODE_OPTIONS=--openssl-legacy-provider` to the client scripts.

**The fix is already applied** - no manual intervention needed!

If you need to run commands manually with this flag:

```bash
# Linux/WSL/Mac
export NODE_OPTIONS=--openssl-legacy-provider

# Windows CMD
set NODE_OPTIONS=--openssl-legacy-provider

# Windows PowerShell
$env:NODE_OPTIONS="--openssl-legacy-provider"
```

### Deprecation Warnings

To suppress deprecation warnings during installation:

```bash
npm install --no-deprecation
```

The `quick-start` script uses this flag automatically.

## Database Management

### View Database (Prisma Studio)

```bash
npm run db:studio
```

Opens a web interface at http://localhost:5555 to view and edit data.

### Reset Database

```bash
cd api
rm prisma/dev.db               # Delete database file
npx prisma migrate deploy      # Recreate and migrate
npm run db:seed                # Re-seed data
```

### Create New Migration

```bash
cd api
# Edit prisma/schema.prisma first
npx prisma migrate dev --name your_migration_name
```

## Project Structure

```
CoWorkoholics/
├── api/                      # Express backend
│   ├── .env                 # Environment variables (created)
│   ├── .env.example         # Template
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   ├── seed.js          # Seed script
│   │   ├── dev.db           # SQLite database (generated)
│   │   └── migrations/      # Migration history
│   ├── routes/              # API endpoints
│   └── package.json
├── client/                   # React frontend
│   ├── src/
│   └── package.json         # (OpenSSL fix applied)
└── package.json             # Root workspace scripts
```

## Available Scripts

### Root Level

| Script | Description |
|--------|-------------|
| `npm run quick-start` | Complete setup + start (recommended) |
| `npm run setup` | Install dependencies + initialize DB |
| `npm run setup-api` | Setup API: install, init DB, seed |
| `npm run setup-client` | Setup client: install with OpenSSL fix |
| `npm run install-all` | Install all dependencies |
| `npm run dev` | Start API + client servers |
| `npm run db:init` | Generate Prisma client + migrate |
| `npm run db:seed` | Seed database |
| `npm run db:migrate` | Run migrations (dev mode) |
| `npm run db:studio` | Open Prisma Studio |

### API Scripts

```bash
cd api
npm start          # Start with nodemon
npm run db:seed    # Seed database
```

### Client Scripts

```bash
cd client
npm start          # Start React dev server (OpenSSL fix included)
npm run build      # Build for production (OpenSSL fix included)
npm test           # Run tests
```

## Troubleshooting

### DATABASE_URL Not Found

**Symptom**: `Environment variable not found: DATABASE_URL`

**Solution**:
```bash
# Verify .env exists
ls -la api/.env

# If missing, create it (will overwrite if exists - backup first if needed):
cat > api/.env << 'EOF'
DATABASE_URL="file:./dev.db"
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
EOF

# Then initialize
npm run db:init
```

### OpenSSL Error (ERR_OSSL_EVP_UNSUPPORTED)

**Symptom**: `error:0308010C:digital envelope routines::unsupported`

**Solution**: Already fixed in `client/package.json`. If still occurring:

```bash
# Verify the fix is in package.json
grep "NODE_OPTIONS" client/package.json

# Should show:
# "start": "NODE_OPTIONS=--openssl-legacy-provider react-scripts start",
```

### Prisma Client Not Generated

**Symptom**: `Cannot find module '@prisma/client'`

**Solution**:
```bash
cd api
npx prisma generate
```

### Port Already in Use

**Symptom**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or for port 5000
lsof -ti:5000 | xargs kill -9
```

### Database File Missing

**Symptom**: `Error: open /path/to/dev.db: no such file`

**Solution**:
```bash
npm run db:init  # Creates database and runs migrations
npm run db:seed  # Populates with sample data
```

## Development Workflow

1. **Make changes to code**
2. **If schema changed**:
   ```bash
   cd api
   npx prisma migrate dev --name describe_change
   ```
3. **Restart servers**: Press Ctrl+C and run `npm run dev` again
4. **View database**: `npm run db:studio`

## Production Deployment

### Build Frontend

```bash
cd client
npm run build
```

Creates optimized production build in `client/build/`.

### Configure Environment

Create `api/.env.production`:

```env
DATABASE_URL="file:./prod.db"
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-domain.com
```

### Start Production Server

```bash
cd api
NODE_ENV=production node bin/www
```

## Support

For issues, please check:
1. This SETUP.md file
2. README.md Troubleshooting section
3. GitHub Issues: https://github.com/enekomb/CoWorkoholics/issues

---

**Happy Coding! 🚀**

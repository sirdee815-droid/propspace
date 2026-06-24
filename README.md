# PropSpace — Property Listing App

Full-stack MERN app: React + Node.js/Express + MongoDB

## Setup

### 1. Backend
```bash
cd server
cp .env.example .env        # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev                 # runs on http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm run dev                 # runs on http://localhost:5173
```

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/auth/register | No | Register new user |
| POST | /api/auth/login | No | Login, returns JWT |
| GET | /api/properties | No | All listings (filterable) |
| GET | /api/properties/mine | Yes | Caller's listings |
| GET | /api/properties/:id | No | Single listing |
| POST | /api/properties | Yes | Create listing |
| PUT | /api/properties/:id | Yes (owner) | Update listing |
| DELETE | /api/properties/:id | Yes (owner) | Delete listing |
| GET | /api/users/profile | Yes | Get own profile |
| PUT | /api/users/profile | Yes | Update profile |
| PUT | /api/users/password | Yes | Change password |

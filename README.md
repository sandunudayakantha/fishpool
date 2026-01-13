# FishPool

A MERN stack application for ornamental fish trading.

## Prerequisites
- Node.js (v14+)
- MongoDB (Running locally or UR in .env)

## Setup

1. **Clone & Install Dependencies**
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd frontend
   npm install
   ```

2. **Environment Variables**
   - Backend: `backend/.env` is already configured for local development.
     ```
     PORT=5000
     MONGO_URI=mongodb://localhost:27017/fishpool
     JWT_SECRET=your_secret
     ```

3. **Run Application**
   Open two terminals:

   **Terminal 1 (Backend):**
   ```bash
   cd backend
   npm run dev
   ```

   **Terminal 2 (Frontend):**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access App**
   Open `http://localhost:5173` in your browser.

## User Roles
- **Default User**: Can view and search listings.
- **Seller**: Can create a stall and add listings (Switch mode in Navbar).
- **Super Admin**: Manages Species/Varieties. (You need to manually change role to `superadmin` in MongoDB for the first admin).

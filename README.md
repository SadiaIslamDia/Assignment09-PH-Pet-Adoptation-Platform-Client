# HappyTails — Pet Adoption Platform (Client)

Frontend web application for **HappyTails**, a full-stack pet adoption platform where users can browse pets, submit adoption requests, save wishlists, and manage pet listings.

- **Live Website URL**: `https://your-happytails-client.vercel.app` *(update after deployment)*

## Features
- **Firebase Authentication + HTTPOnly JWT**: Email/password login and registration with password strength validation, plus Google sign-in, synced with server `httpOnly` JWT cookies.
- **Persistent Private Routes**: Reloading any private route shows a loading spinner while auth state resolves instead of redirecting logged-in users to Login.
- **Server-Driven Browse & Discovery**: Debounced name search, multi-species filtering, and sorting by newest, adoption fee, and age synced with URL query parameters.
- **Adoption Workflow & Owner Dashboard**: Submit adoption requests with pickup dates, manage listings (Total/Available/Adopted stats, Edit modal, Delete confirmation modal), and approve/reject incoming requests.
- **Wishlist & Dark/Light Theme**: Save favorite pets to MongoDB and toggle between light and dark themes with `localStorage` persistence.
- **Accessible Motion & Responsive Layout**: Subtle Framer Motion animations respecting `prefers-reduced-motion` and a responsive dashboard drawer on mobile.

## NPM Packages Used
- `react`, `react-dom`
- `react-router-dom`
- `@tanstack/react-query`
- `axios`
- `react-hook-form`
- `react-hot-toast`
- `framer-motion`
- `lucide-react`
- `firebase`
- `tailwindcss`, `@tailwindcss/vite`

## Environment Variables
Create a `.env` file in `pet-adoption-client/` using `.env.example`:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## Local Setup
```bash
git clone <your-client-repo-url>
cd pet-adoption-client
npm install
cp .env.example .env
# Fill in your Firebase Web App credentials in .env
npm run dev
```

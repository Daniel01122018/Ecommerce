# AI Agent Context & Handoff 🤖

Welcome, fellow Agent! If you are reading this on a new machine or starting a new session, this file will give you the complete context of the `GlassCommerce` project so you can pick up exactly where we left off.

## 🏛️ Project Architecture

This is a mono-repo style folder structure divided into two parts:

### 1. `ecommerce-backend/`
- **Tech Stack:** Node.js, Express, TypeScript, Prisma ORM, PostgreSQL.
- **Current State:** 
  - Database is localized using Docker (`docker-compose.yml` includes `postgres` and `pgAdmin`).
  - Prisma schema (`prisma/schema.prisma`) is defined with `User`, `Product`, `Order`, `OrderItem` models.
  - Embedded Roles (`enum Role`): `ADMIN`, `SELLER`, `CUSTOMER`.
  - Authentication is implemented via `bcrypt` and `jsonwebtoken`. Middleware restricts routes by role.
  - Fully working Product CRUD routes (`GET /api/products`, `POST /api/products` for sellers, etc.).
  - A robust seed file is implemented (`npx prisma db seed`) creating dummy admin and seller users, and assigning them products.

### 2. `ecommerce-app/`
- **Tech Stack:** React Native via Expo, NativeWind v2 for Styling, React Navigation, React Query, Axios.
- **Current State:**
  - True Glassmorphism UI is achieved via `ImageBackground` and `expo-blur` across screens. Dark/Light modes are fully functional using `ThemeContext`.
  - Global `AuthContext` tracks the JWT (saved via `@react-native-async-storage/async-storage`).
  - Navigation handles conditional TabBars (`MainTabNavigator`):
    - **`HomeTab`**: Fetches real products from the API.
    - **`SellerTab`**: Revealed ONLY for `SELLER` roles. Contains their HQ summary.
    - **`AdminTab`**: Revealed ONLY for `ADMIN` roles. Contains system supervision options.
    - **`CartTab`** and **`ProfileTab`**.

## 🚀 Where We Left Off (The To-Do List)
As of the last commit, the core architectural foundation and navigation UI are complete. Your next goals should be:

1. **Seller Product CRUD:** Build the detailed interfaces inside the `SellerDashboardScreen` so sellers can actually create, edit, or delete their products using the backend API.
2. **Admin Dashboard Logic:** Connect the `AdminDashboardScreen` buttons to actual lists so Admins can inspect existing users and products.
3. **Cart & Orders:** Connect the `CartScreen` to an actual Context/Zustand state and implement checkout endpoints.

## 🔧 Operational Guidelines for Agents
1. **Always use Web Preview:** Expo web (`npx expo start --web`) works beautifully and ensures high-speed verification. Ensure `src/api/client.ts` falls back to `http://localhost:3000/api` correctly.
2. **Glassmorphism:** Do not strip out the `BlurView` from `expo-blur` or switch entirely to flat Tailwind classes if redesigning. The user expects high-end translucent aesthetics.
3. **TypeScript:** Strictly type out any new API responses or Prisma queries you hook to the frontend.
4. **Dependencies:** Ensure you use `--legacy-peer-deps` on the Expo side if you must install new nested packages, as we bypassed a few dependency clashes matching `expo-blur` and React Native core.

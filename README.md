# GlassCommerce 🛒

A full-stack modern E-Commerce application with a beautiful Glassmorphism design, built using React Native (Expo) and a robust Node.js backend powered by PostgreSQL and Prisma.

> **🤖 For AI Coding Agents:** If you are an AI assistant tasked with continuing the development of this project, please read the `AGENT_CONTEXT.md` file located at the root directory before modifying any code. It contains the current state, architecture guidelines, and the next steps needed for development.

## 🏗️ Architecture Stack

### Frontend (Mobile & Web)
- **Framework:** React Native via [Expo](https://expo.dev/)
- **UI & Styling:** NativeWind (TailwindCSS for React Native), native `expo-blur` for authentic Glassmorphism effects
- **Navigation:** `@react-navigation/native-stack` & `bottom-tabs`
- **Global State & Cache:** TanStack Query (React Query) + Context API
- **Icons:** `lucide-react-native`

### Backend (API)
- **Framework:** Node.js with Express & TypeScript
- **Database ORM:** [Prisma](https://www.prisma.io/)
- **Database:** PostgreSQL (Dockerized)
- **Authentication:** JWT (JSON Web Tokens) with Role-Based Access Control (RBAC) passwords hashed using `bcrypt`

## 🚀 Features
- **Glassmorphism UI:** Translucent background blur, dark & light theme modes adaptive natively.
- **RBAC (Role Based Access):** 
  - `CUSTOMER`: Browses products, adds to cart.
  - `SELLER`: Access to a Seller HQ dashboard to manage their own products (CRUD).
  - `ADMIN`: Global supervisor with ability to manage all users and global catalog.
- **Universal Run:** Designed to execute seamlessly on Android, iOS, and Web.

---

## 🛠️ Getting Started & Setup Guide

### Prerequisites
To run this project on your machine, you need:
1. **[Node.js](https://nodejs.org/)** (v18 or higher)
2. **[Docker Desktop](https://www.docker.com/)** (to run the PostgreSQL database locally)
3. **[npm](https://www.npmjs.com/)** (Package manager, usually comes with Node.js)

### Step 1: Clone the Repository
```bash
git clone https://github.com/Daniel01122018/Ecommerce.git
cd Ecommerce
```

### Step 2: Setup the Backend (Database & API)

1. **Navigate to the Backend folder:**
   ```bash
   cd ecommerce-backend
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the Database via Docker:**
   ```bash
   docker-compose up -d
   ```
   *This will start a PostgreSQL instance mapped to port 5432, and pgAdmin mapped to 5050.*

4. **Initialize Prisma & Database Schema:**
   *(Ensure you have an `.env` file generated or copy `.env.example` if available, it should contain `DATABASE_URL`)*
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Seed the Database (Create dummy users and products):**
   ```bash
   npm run seed
   # or npx prisma db seed
   ```
   *Wait for the console log indicating admin/seller users and products were successfully injected.*

6. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   API will be available at `http://localhost:3000`. Keep this terminal open.

### Step 3: Setup the Frontend (React Native / Expo)

1. **Open a new terminal session and navigate to the App folder:**
   ```bash
   cd ecommerce-app
   ```
2. **Install dependencies:**
   *(We recommend using the `--legacy-peer-deps` flag to ensure safe installation of UI overlapping libraries).*
   ```bash
   npm install --legacy-peer-deps
   ```
3. **Start the Expo Server:**
   ```bash
   npx expo start
   ```
   * Press **`w`** to open in Web Browser (Recommended for quick testing).
   * Press **`a`** to open in Android Emulator.
   * Press **`i`** to open in iOS Simulator.
   * Or scan the QR code with the Expo Go app on your physical smartphone device.

## 🔐 Built-in Test Credentials
Thanks to the Seed script, you can log in immediately:
- **Admin Panel:** `admin@ecommerce.com` / `admin123`
- **Seller Panel:** `seller@ecommerce.com` / `seller123`

---
Made with ❤️ through Antigravity.

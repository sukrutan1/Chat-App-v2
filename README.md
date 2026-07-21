<div align="center">
  <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop" alt="Chat App Banner" width="100%" style="border-radius: 12px; max-height: 300px; object-fit: cover;" />

  # 💬 Real-Time Chat Application

  A fully functional, modern, and highly responsive real-time chat application built with the MERN stack and Socket.io. Features a beautiful Glassmorphism UI, real-time messaging, read receipts, and global state management.

  **[✨ View Live Demo ✨](https://chat-app-v2-2bz2.onrender.com)**

  [![Deploy Status](https://img.shields.io/badge/Deploy-Render-46E3B7?style=flat-square&logo=render&logoColor=white)](https://chat-app-v2-2bz2.onrender.com)
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
</div>

<hr />

## 🚀 Features

- **Real-Time Messaging:** Instant message delivery without page reloads using WebSockets.
- **Online Presence:** See who is currently online in real-time with green indicator dots.
- **Read Receipts:** Messages show a `• Seen` indicator as soon as the recipient opens the chat.
- **Authentication:** Secure user login and registration using JWT (JSON Web Tokens) stored in HTTP-only cookies.
- **Modern UI/UX:** A stunning Glassmorphism design system with dark mode aesthetics and smooth micro-animations.
- **Single Service Deployment:** Optimized to serve both the React frontend and Node.js backend from a single Render Web Service.

## 🛠️ Technologies Used

### Frontend
- ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) **React** (Vite)
- ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white) **React Router** for navigation
- ![Zustand](https://img.shields.io/badge/zustand-%2320232a.svg?style=for-the-badge&logo=react) **Zustand** for global state management
- ![Socket.io](https://img.shields.io/badge/Socket.io-black?style=for-the-badge&logo=socket.io&badgeColor=010101) **Socket.io-client** for real-time bidirectional event-based communication
- ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white) **Vanilla CSS** for custom Glassmorphism styling

### Backend
- ![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white) **Node.js**
- ![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB) **Express.js** (v5)
- ![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white) **MongoDB** & **Mongoose**
- ![Socket.io](https://img.shields.io/badge/Socket.io-black?style=for-the-badge&logo=socket.io&badgeColor=010101) **Socket.io** for WebSockets
- ![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens) **JSON Web Tokens** & **Bcrypt** for security

---

## 📂 Project Structure

The project follows a monorepo-style structure where both frontend and backend reside in the same repository. This makes deployment and dependency management easier.

```text
Chat App V2/
│
├── backend/                  # Node.js Express Server
│   ├── src/
│   │   ├── controllers/      # Route logic (auth, messages)
│   │   ├── lib/              # Utilities (DB connection, Socket setup)
│   │   ├── middleware/       # Express middlewares (JWT auth)
│   │   ├── models/           # Mongoose schemas (User, Message)
│   │   ├── routes/           # Express routes
│   │   └── server.js         # Entry point & Express configuration
│   └── package.json
│
├── frontend/                 # React Vite Application
│   ├── src/
│   │   ├── assets/           # Static assets (images, icons)
│   │   ├── components/       # Reusable UI components (Sidebar, ChatContainer)
│   │   ├── lib/              # Axios configuration & constants
│   │   ├── pages/            # App pages (Home, Login, Signup, Settings)
│   │   ├── store/            # Zustand global state (Auth, Chat)
│   │   ├── App.jsx           # Main routing component
│   │   └── index.css         # Global styles & Glassmorphism design system
│   └── package.json
│
└── package.json              # Root package.json for Render Deployment
```

---

## 🔌 Socket.io Implementation Details

Real-time capabilities are the core of this application. Here is how WebSockets were implemented using Socket.io to achieve seamless communication:

### 1. Connection & Authentication
When a user successfully logs in or the page refreshes (and the session is validated via `checkAuth`), the frontend establishes a persistent WebSocket connection to the backend. The user's `userId` is passed in the connection handshake.

### 2. Online Presence Mapping (`userSocketMap`)
The backend maintains a fast, in-memory dictionary `userSocketMap` that maps database `userId`s to active `socket.id`s. 
- When a user connects, their ID is added to the map.
- The server broadcasts an event (`getOnlineUsers`) to **all** connected clients containing an array of currently online `userId`s.
- The React frontend listens to this event and updates the green indicators in the `Sidebar`.

### 3. Targeted Message Delivery (`io.to()`)
When User A sends a message to User B:
1. The message is first saved to the MongoDB database to ensure persistence.
2. The server looks up User B's `socket.id` from the `userSocketMap`.
3. If User B is online, the server uses `io.to(receiverSocketId).emit("newMessage", message)` to push the message **only** to User B.
4. User B's frontend receives the event, appends the message to their local Zustand state, and the UI updates instantly.

### 4. Real-Time Read Receipts
When User B receives the message (and they have the chat open), their frontend automatically triggers an API call to mark the message as `seen` in the database. 
Upon successful database update, the backend emits a `messagesSeen` event back to User A. User A's frontend catches this and appends the `• Seen` indicator to their last sent message.

---

## 💻 Local Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/Chat-App-v2.git
   cd Chat-App-v2
   ```

2. **Install dependencies:**
   Run this command in the root folder to install packages for both backend and frontend.
   ```bash
   npm run build
   ```

3. **Environment Variables:**
   Create a `.env` file inside the `backend/` directory and add the following:
   ```env
   PORT=5001
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   NODE_ENV=development
   ```

4. **Run the Application:**
   Start the backend (from the `backend/` folder):
   ```bash
   npm run dev
   ```
   Start the frontend (from the `frontend/` folder):
   ```bash
   npm run dev
   ```

---
<div align="center">
  <i>Built with ❤️ using React and Node.js</i>
</div>

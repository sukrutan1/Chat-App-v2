import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import router from "./routes/routes.js";
import messageRouter from "./routes/message.routes.js";
import { ConnectDB } from "./lib/db.js";
import { app, server } from "./lib/socket.js";
import cookieParser from "cookie-parser";
dotenv.config();

const __dirname = path.resolve();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use("/api", router);
app.use("/api/messages", messageRouter);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

server.listen(process.env.PORT, () => {
  ConnectDB();
  console.log(`Server started on port ${process.env.PORT}`);
});

import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import router from "./routes/routes.js";
import { ConnectDB } from "./lib/db.js";
dotenv.config();

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use("/api", router);

app.listen(process.env.PORT, () => {
  ConnectDB();
  console.log(`Server started on port ${process.env.PORT}`);
});

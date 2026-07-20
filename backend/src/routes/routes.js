import express from "express";
import {
  homePage,
  login,
  signup,
  logout,
  profileSettings,
} from "../controllers/controllers.js";
import { protectedRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", homePage);
router.post("/login", login);
router.post("/signup", signup);
router.post("/logout", logout);
router.put("/settings", protectedRoute, profileSettings);

export default router;

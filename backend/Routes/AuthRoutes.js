import express from "express";
import {
  registerUser,
  loginUser,
  getAllUsers,
  updateUser,
  deleteUser,
} from "../Controllers/AuthControllers.js";
import { protect } from "../Middleware/authMiddleware.js";

const router = express.Router();

//Public Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

//Protected Routes
router.get("/users", protect, getAllUsers);
router.put("/users/:id", protect, updateUser);
router.delete("/users/:id", protect, deleteUser);

export default router;

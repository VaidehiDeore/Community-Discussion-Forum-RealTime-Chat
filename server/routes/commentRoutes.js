import express from "express";
import { deleteComment, flagComment } from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.delete("/:commentId", protect, deleteComment);
router.post("/:commentId/flag", protect, flagComment);
export default router;

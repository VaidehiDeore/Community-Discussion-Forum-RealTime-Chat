import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { addComment } from "../controllers/commentController.js";
import { createDiscussion, deleteDiscussion, flagDiscussion, getDiscussionById, getDiscussions, updateDiscussion, voteDiscussion } from "../controllers/discussionController.js";

const router = express.Router();

router.route("/").get(getDiscussions).post(protect, createDiscussion);
router.route("/:id").get(getDiscussionById).put(protect, updateDiscussion).delete(protect, deleteDiscussion);
router.post("/:id/comments", protect, addComment);
router.post("/:id/vote", protect, voteDiscussion);
router.post("/:id/flag", protect, flagDiscussion);

export default router;

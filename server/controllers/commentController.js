import Comment from "../models/Comment.js";
import Discussion from "../models/Discussion.js";
import Notification from "../models/Notification.js";

export const addComment = async (req, res) => {
  const { content, parentComment } = req.body;
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) return res.status(404).json({ message: "Discussion not found." });
  if (!content) return res.status(400).json({ message: "Comment cannot be empty." });

  const comment = await Comment.create({ discussion: discussion._id, author: req.user._id, content, parentComment: parentComment || null });
  const populated = await comment.populate("author", "name avatar role");

  if (discussion.author.toString() !== req.user._id.toString()) {
    await Notification.create({ recipient: discussion.author, sender: req.user._id, type: "comment", title: "New comment", message: `${req.user.name} commented on your discussion`, discussion: discussion._id });
  }
  res.status(201).json(populated);
};

export const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.commentId);
  if (!comment) return res.status(404).json({ message: "Comment not found." });
  if (comment.author.toString() !== req.user._id.toString() && req.user.role === "member") {
    return res.status(403).json({ message: "You can delete only your own comment." });
  }
  await comment.deleteOne();
  res.json({ message: "Comment deleted." });
};

export const flagComment = async (req, res) => {
  const { reason } = req.body;
  const comment = await Comment.findByIdAndUpdate(req.params.commentId, { isFlagged: true, flagReason: reason || "Flagged by user" }, { new: true });
  res.json(comment);
};

import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  discussion: { type: mongoose.Schema.Types.ObjectId, ref: "Discussion", required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String, required: true },
  parentComment: { type: mongoose.Schema.Types.ObjectId, ref: "Comment", default: null },
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  isFlagged: { type: Boolean, default: false },
  flagReason: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Comment", commentSchema);

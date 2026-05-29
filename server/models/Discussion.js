import mongoose from "mongoose";

const discussionSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  category: { type: String, required: true, default: "General" },
  tags: [{ type: String, lowercase: true, trim: true }],
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  downvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  views: { type: Number, default: 0 },
  isFlagged: { type: Boolean, default: false },
  flagReason: { type: String, default: "" }
}, { timestamps: true });

discussionSchema.index({ title: "text", content: "text", tags: "text", category: "text" });

export default mongoose.model("Discussion", discussionSchema);

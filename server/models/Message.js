import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  room: { type: String, required: true, default: "general" },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  content: { type: String, required: true },
  messageType: { type: String, enum: ["text", "image", "file"], default: "text" },
  readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

export default mongoose.model("Message", messageSchema);

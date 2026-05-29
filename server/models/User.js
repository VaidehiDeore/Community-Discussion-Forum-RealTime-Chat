import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  avatar: { type: String, default: "" },
  bio: { type: String, default: "Community member building and learning together." },
  skills: [{ type: String }],
  role: { type: String, enum: ["admin", "moderator", "member"], default: "member" },
  reputation: { type: Number, default: 0 },
  isOnline: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("User", userSchema);

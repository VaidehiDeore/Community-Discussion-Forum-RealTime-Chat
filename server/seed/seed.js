import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Discussion from "../models/Discussion.js";
import Comment from "../models/Comment.js";
import Message from "../models/Message.js";
import Notification from "../models/Notification.js";

dotenv.config();
await connectDB();
await Promise.all([User.deleteMany(), Discussion.deleteMany(), Comment.deleteMany(), Message.deleteMany(), Notification.deleteMany()]);
const pass = await bcrypt.hash("123456", 10);
const users = await User.insertMany([
  { name: "Vaidehi", email: "vaidehi@example.com", password: pass, role: "admin", avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Vaidehi", skills: ["React", "Node.js", "Socket.IO"] },
  { name: "Aarav", email: "aarav@example.com", password: pass, role: "member", avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Aarav", skills: ["MongoDB", "Express"] },
  { name: "Priya", email: "priya@example.com", password: pass, role: "moderator", avatar: "https://api.dicebear.com/8.x/initials/svg?seed=Priya", skills: ["Frontend", "UI"] }
]);
const discussions = await Discussion.insertMany([
  { title: "How should I start learning MERN Stack?", content: "I want a beginner-friendly roadmap for MongoDB, Express, React, and Node.js. What should I learn first?", category: "MERN", tags: ["mern", "beginner", "roadmap"], author: users[0]._id, upvotes: [users[1]._id] },
  { title: "Best way to implement JWT authentication?", content: "I am building a full-stack app and want to understand how to protect routes using JWT.", category: "Backend", tags: ["jwt", "auth", "security"], author: users[1]._id, upvotes: [users[0]._id, users[2]._id] },
  { title: "How does Socket.IO real-time chat work?", content: "Can someone explain rooms, events, emit, broadcast, and typing indicators in simple words?", category: "Real-Time", tags: ["socketio", "chat", "realtime"], author: users[2]._id }
]);
await Comment.insertMany([
  { discussion: discussions[0]._id, author: users[1]._id, content: "Start with JavaScript basics, then React, then Node/Express, and finally MongoDB integration." },
  { discussion: discussions[1]._id, author: users[0]._id, content: "Use bcrypt for password hashing and JWT only for logged-in route access." }
]);
await Message.insertMany([
  { sender: users[0]._id, room: "general", content: "Welcome to CommunityHub!" },
  { sender: users[1]._id, room: "general", content: "This real-time chat is working with Socket.IO." },
  { sender: users[2]._id, room: "mern-help", content: "Ask your MERN doubts here." }
]);
console.log("Seed completed. Demo password for all users: 123456");
process.exit();

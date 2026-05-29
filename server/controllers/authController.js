import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import User from "../models/User.js";

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const registerUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: "Email already registered." });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed, avatar: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(name)}` });
  res.status(201).json({
    token: createToken(user._id),
    user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar, bio: user.bio }
  });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid email or password." });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid email or password." });

  res.json({
    token: createToken(user._id),
    user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar, bio: user.bio }
  });
};

export const getMe = async (req, res) => {
  res.json(req.user);
};

export const updateProfile = async (req, res) => {
  const { name, bio, avatar, skills } = req.body;
  const user = await User.findById(req.user._id);
  user.name = name || user.name;
  user.bio = bio ?? user.bio;
  user.avatar = avatar || user.avatar;
  user.skills = Array.isArray(skills) ? skills : user.skills;
  await user.save();
  res.json({ id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar, bio: user.bio, skills: user.skills });
};

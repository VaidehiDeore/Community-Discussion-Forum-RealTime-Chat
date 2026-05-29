import Message from "../models/Message.js";

export const getMessages = async (req, res) => {
  const { room = "general" } = req.query;
  const messages = await Message.find({ room }).populate("sender", "name avatar role").sort({ createdAt: 1 }).limit(100);
  res.json(messages);
};

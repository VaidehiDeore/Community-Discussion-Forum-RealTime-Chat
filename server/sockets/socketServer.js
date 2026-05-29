import jwt from "jsonwebtoken";
import Message from "../models/Message.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";

const onlineUsers = new Map();

export const initializeSocket = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Socket auth token missing"));
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("-password");
      if (!user) return next(new Error("Socket user not found"));
      socket.user = user;
      next();
    } catch (error) {
      next(new Error("Socket authentication failed"));
    }
  });

  io.on("connection", async (socket) => {
    onlineUsers.set(socket.user._id.toString(), { socketId: socket.id, user: socket.user });
    await User.findByIdAndUpdate(socket.user._id, { isOnline: true });
    io.emit("presence:update", Array.from(onlineUsers.values()).map(item => ({ id: item.user._id, name: item.user.name, avatar: item.user.avatar })));
    console.log(`User connected: ${socket.user.name}`);

    socket.on("room:join", (room) => {
      socket.join(room);
      socket.emit("room:joined", room);
    });

    socket.on("typing:start", ({ room }) => {
      socket.to(room).emit("typing:update", { userId: socket.user._id, name: socket.user.name, isTyping: true });
    });

    socket.on("typing:stop", ({ room }) => {
      socket.to(room).emit("typing:update", { userId: socket.user._id, name: socket.user.name, isTyping: false });
    });

    socket.on("message:send", async ({ room = "general", content, receiver = null }) => {
      if (!content?.trim()) return;
      const message = await Message.create({ sender: socket.user._id, room, content, receiver });
      const populated = await message.populate("sender", "name avatar role");
      io.to(room).emit("message:new", populated);

      if (receiver) {
        const note = await Notification.create({ recipient: receiver, sender: socket.user._id, type: "message", title: "New message", message: `${socket.user.name} sent you a message` });
        const target = onlineUsers.get(receiver.toString());
        if (target) io.to(target.socketId).emit("notification:new", note);
      }
    });

    socket.on("disconnect", async () => {
      onlineUsers.delete(socket.user._id.toString());
      await User.findByIdAndUpdate(socket.user._id, { isOnline: false });
      io.emit("presence:update", Array.from(onlineUsers.values()).map(item => ({ id: item.user._id, name: item.user.name, avatar: item.user.avatar })));
      console.log(`User disconnected: ${socket.user.name}`);
    });
  });
};

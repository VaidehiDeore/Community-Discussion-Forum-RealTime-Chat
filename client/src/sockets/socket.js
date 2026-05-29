import { io } from "socket.io-client";

let socket;
export const getSocket = () => {
  const token = localStorage.getItem("forum_token");
  if (!socket && token) {
    socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", { auth: { token } });
  }
  return socket;
};
export const disconnectSocket = () => { if (socket) { socket.disconnect(); socket = null; } };

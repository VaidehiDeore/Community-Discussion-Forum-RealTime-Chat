import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import api from "../services/api";
import { getSocket } from "../sockets/socket";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const unread = items.filter(n => !n.isRead).length;

  const load = async () => { const { data } = await api.get("/notifications"); setItems(data); };
  useEffect(() => {
    load().catch(() => {});
    const socket = getSocket();
    socket?.on("notification:new", (n) => setItems(prev => [n, ...prev]));
    return () => socket?.off("notification:new");
  }, []);

  const markAll = async () => { await api.put("/notifications/read-all"); setItems(prev => prev.map(n => ({ ...n, isRead: true }))); };
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative btn-secondary p-3"><Bell size={20}/>{unread > 0 && <span className="absolute -top-1 -right-1 h-5 min-w-5 rounded-full bg-pink-500 text-xs grid place-items-center">{unread}</span>}</button>
      {open && <div className="absolute right-0 mt-3 w-80 glass rounded-3xl p-4 shadow-glow z-50">
        <div className="flex justify-between items-center mb-3"><h3 className="font-black">Notifications</h3><button onClick={markAll} className="text-xs text-indigo-300">Mark all read</button></div>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {items.length === 0 && <p className="text-sm text-slate-400">No notifications yet.</p>}
          {items.map(n => <div key={n._id} className={`rounded-2xl p-3 ${n.isRead ? "bg-white/5" : "bg-indigo-500/15"}`}><p className="font-bold text-sm">{n.title}</p><p className="text-xs text-slate-300">{n.message}</p></div>)}
        </div>
      </div>}
    </div>
  );
}

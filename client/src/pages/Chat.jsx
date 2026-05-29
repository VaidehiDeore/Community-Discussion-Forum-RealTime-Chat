import { useEffect, useRef, useState } from "react";
import { Send, Users } from "lucide-react";
import api from "../services/api";
import { getSocket } from "../sockets/socket";
import { useAuth } from "../context/AuthContext";

export default function Chat() {
  const { user } = useAuth();
  const [room, setRoom] = useState("general");
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");
  const [online, setOnline] = useState([]);
  const [typing, setTyping] = useState(null);
  const bottomRef = useRef(null);

  const loadMessages = async () => { const { data } = await api.get("/chat/messages", { params: { room } }); setMessages(data); };
  useEffect(() => {
    loadMessages();
    const socket = getSocket();
    socket.emit("room:join", room);
    socket.on("message:new", (msg) => { if (msg.room === room) setMessages(prev => [...prev, msg]); });
    socket.on("presence:update", setOnline);
    socket.on("typing:update", (data) => { if (data.isTyping) setTyping(data.name); else setTyping(null); });
    return () => { socket.off("message:new"); socket.off("presence:update"); socket.off("typing:update"); };
  }, [room]);
  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  const send = (e) => { e.preventDefault(); if (!content.trim()) return; getSocket().emit("message:send", { room, content }); setContent(""); getSocket().emit("typing:stop", { room }); };
  const handleTyping = (value) => { setContent(value); const socket = getSocket(); socket.emit("typing:start", { room }); clearTimeout(window.typingTimer); window.typingTimer = setTimeout(() => socket.emit("typing:stop", { room }), 900); };
  const rooms = ["general", "mern-help", "frontend", "backend", "career", "project-support"];

  return <div className="grid xl:grid-cols-[260px_1fr_280px] gap-5 h-[calc(100vh-130px)]">
    <aside className="glass rounded-[2rem] p-4 overflow-y-auto"><h3 className="font-black mb-4">Channels</h3>{rooms.map(r => <button key={r} onClick={()=>setRoom(r)} className={`w-full text-left rounded-2xl px-4 py-3 mb-2 ${room===r ? "bg-indigo-500/25 border border-indigo-400/30" : "hover:bg-white/8"}`}># {r}</button>)}<input className="input mt-3" placeholder="Custom room name" onKeyDown={e=>{if(e.key==='Enter' && e.currentTarget.value){setRoom(e.currentTarget.value); e.currentTarget.value='';}}}/></aside>
    <section className="glass rounded-[2rem] flex flex-col overflow-hidden">
      <div className="p-5 border-b border-white/10"><h1 className="text-2xl font-black">#{room}</h1><p className="text-sm text-slate-400">Real-time Socket.IO channel</p></div>
      <div className="flex-1 overflow-y-auto p-5 space-y-4">{messages.map(m => <div key={m._id || Math.random()} className={`flex gap-3 ${m.sender?._id===user?.id ? "justify-end" : ""}`}>{m.sender?._id!==user?.id && <img src={m.sender?.avatar} className="h-9 w-9 rounded-xl"/>}<div className={`max-w-[75%] rounded-3xl p-4 ${m.sender?._id===user?.id ? "bg-indigo-500/35" : "bg-white/8"}`}><p className="text-xs text-slate-400 mb-1">{m.sender?.name || "User"}</p><p>{m.content}</p></div></div>)}<div ref={bottomRef}/></div>
      {typing && <p className="px-5 pb-2 text-sm text-indigo-300">{typing} is typing...</p>}
      <form onSubmit={send} className="p-4 border-t border-white/10 flex gap-3"><input className="input" placeholder="Type a live message..." value={content} onChange={e=>handleTyping(e.target.value)}/><button className="btn-primary flex items-center gap-2"><Send size={18}/> Send</button></form>
    </section>
    <aside className="glass rounded-[2rem] p-4 overflow-y-auto"><h3 className="font-black flex items-center gap-2"><Users size={18}/> Online Users</h3><div className="mt-4 space-y-3">{online.length===0 ? <p className="text-sm text-slate-400">Open in two browsers to test presence.</p> : online.map(u => <div key={u.id} className="flex items-center gap-3"><span className="h-2.5 w-2.5 bg-emerald-400 rounded-full"/><img src={u.avatar} className="h-9 w-9 rounded-xl"/><span className="font-bold text-sm">{u.name}</span></div>)}</div></aside>
  </div>;
}

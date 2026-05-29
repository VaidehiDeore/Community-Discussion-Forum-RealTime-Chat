import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PenLine } from "lucide-react";
import api from "../services/api";

export default function CreateDiscussion() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", category: "MERN", tags: "" });
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault(); setError("");
    try { const { data } = await api.post("/discussions", form); navigate(`/discussion/${data._id}`); }
    catch (err) { setError(err.response?.data?.message || "Could not create discussion"); }
  };
  return <div className="max-w-4xl mx-auto">
    <div className="glass rounded-[2rem] p-8 shadow-glow">
      <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 grid place-items-center mb-4"><PenLine /></div>
      <h1 className="text-4xl font-black">Create Discussion</h1><p className="text-slate-400 mt-2">This is a real form. Your discussion will be saved in MongoDB and shown on the dashboard.</p>
      {error && <p className="mt-4 rounded-2xl bg-red-500/15 border border-red-400/20 p-3 text-sm text-red-200">{error}</p>}
      <form onSubmit={submit} className="mt-7 space-y-5">
        <input className="input" placeholder="Discussion title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
        <select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>MERN</option><option>Frontend</option><option>Backend</option><option>Real-Time</option><option>Career</option><option>General</option></select>
        <input className="input" placeholder="Tags separated by comma: react, socketio, mongodb" value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})}/>
        <textarea className="input min-h-56" placeholder="Explain your question, idea, or community topic..." value={form.content} onChange={e=>setForm({...form,content:e.target.value})}/>
        <button className="btn-primary">Publish Discussion</button>
      </form>
    </div>
  </div>;
}

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", bio: user?.bio || "", avatar: user?.avatar || "", skills: user?.skills?.join(", ") || "" });
  const [saved, setSaved] = useState(false);
  const submit = async (e) => { e.preventDefault(); const payload = { ...form, skills: form.skills.split(",").map(s=>s.trim()).filter(Boolean) }; const { data } = await api.put("/auth/profile", payload); setUser(data); localStorage.setItem("forum_user", JSON.stringify(data)); setSaved(true); };
  return <div className="max-w-4xl mx-auto grid md:grid-cols-[280px_1fr] gap-6">
    <div className="glass rounded-[2rem] p-6 text-center h-fit"><img src={form.avatar} className="h-28 w-28 rounded-[2rem] mx-auto bg-slate-800"/><h2 className="text-2xl font-black mt-4">{user?.name}</h2><p className="text-slate-400 capitalize">{user?.role}</p><p className="mt-4 text-sm text-slate-300">{user?.bio}</p></div>
    <form onSubmit={submit} className="glass rounded-[2rem] p-7 space-y-5"><h1 className="text-3xl font-black">Edit Profile</h1>{saved && <p className="rounded-2xl bg-emerald-500/15 border border-emerald-400/20 p-3 text-sm text-emerald-200">Profile updated successfully.</p>}<input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input className="input" placeholder="Avatar URL" value={form.avatar} onChange={e=>setForm({...form,avatar:e.target.value})}/><textarea className="input min-h-32" placeholder="Bio" value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})}/><input className="input" placeholder="Skills comma separated" value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})}/><button className="btn-primary">Save Profile</button></form>
  </div>;
}

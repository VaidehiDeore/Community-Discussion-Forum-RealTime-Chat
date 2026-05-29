import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const submit = async (e) => { e.preventDefault(); setError(""); try { await login(form); navigate("/"); } catch (err) { setError(err.response?.data?.message || "Login failed"); } };
  return <div className="min-h-screen bg-grid grid place-items-center p-4 relative overflow-hidden">
    <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,.35),transparent_40%),radial-gradient(circle_at_bottom,rgba(236,72,153,.25),transparent_40%)]" />
    <form onSubmit={submit} className="glass rounded-[2rem] p-8 w-full max-w-md shadow-glow">
      <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 grid place-items-center mb-4"><MessageCircle /></div>
      <h1 className="text-3xl font-black">Welcome Back</h1><p className="text-slate-400 mt-1">Login to join discussions and chat live.</p>
      {error && <p className="mt-4 rounded-2xl bg-red-500/15 border border-red-400/20 p-3 text-sm text-red-200">{error}</p>}
      <div className="mt-6 space-y-4"><input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input className="input" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></div>
      <button className="btn-primary w-full mt-6" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
      <p className="text-center text-sm text-slate-400 mt-5">New here? <Link className="text-indigo-300 font-bold" to="/register">Create account</Link></p>
    </form>
  </div>;
}

import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Bell, Home, LogOut, MessageCircle, PlusCircle, User, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";

export default function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navClass = ({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 transition ${isActive ? "bg-indigo-500/25 text-white border border-indigo-400/30" : "text-slate-300 hover:bg-white/10"}`;

  return (
    <div className="min-h-screen bg-grid relative overflow-hidden">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,.35),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,.22),transparent_34%)]" />
      <aside className="fixed left-4 top-4 bottom-4 w-72 glass rounded-[2rem] p-5 hidden lg:flex flex-col shadow-glow">
        <Link to="/" className="flex items-center gap-3 mb-8">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 grid place-items-center"><Users /></div>
          <div><h1 className="font-black text-lg">CommunityHub</h1><p className="text-xs text-slate-400">Forum + Real-Time Chat</p></div>
        </Link>
        <nav className="space-y-2">
          <NavLink className={navClass} to="/"><Home size={19}/> Dashboard</NavLink>
          <NavLink className={navClass} to="/create"><PlusCircle size={19}/> Create Discussion</NavLink>
          <NavLink className={navClass} to="/chat"><MessageCircle size={19}/> Real-Time Chat</NavLink>
          <NavLink className={navClass} to="/profile"><User size={19}/> Profile</NavLink>
        </nav>
        <div className="mt-auto glass rounded-3xl p-4">
          <div className="flex items-center gap-3">
            <img src={user?.avatar} className="h-11 w-11 rounded-2xl bg-slate-800" />
            <div className="min-w-0"><p className="font-bold truncate">{user?.name}</p><p className="text-xs text-slate-400 capitalize">{user?.role}</p></div>
          </div>
          <button onClick={() => { logout(); navigate('/login'); }} className="mt-4 w-full btn-secondary flex items-center justify-center gap-2"><LogOut size={16}/> Logout</button>
        </div>
      </aside>
      <main className="lg:pl-80 p-4 lg:p-6">
        <header className="glass rounded-[1.8rem] p-4 mb-6 flex items-center justify-between sticky top-4 z-20">
          <div><p className="text-sm text-slate-400">Welcome back,</p><h2 className="font-black text-xl">{user?.name}</h2></div>
          <div className="flex items-center gap-3"><NotificationBell /><Link to="/create" className="btn-primary hidden sm:block">Start Discussion</Link></div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

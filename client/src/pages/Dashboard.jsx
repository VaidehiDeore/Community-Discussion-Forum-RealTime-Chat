import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Hash, MessageCircle, Search, Sparkles, TrendingUp, Users } from "lucide-react";
import api from "../services/api";
import DiscussionCard from "../components/DiscussionCard";

export default function Dashboard() {
  const [discussions, setDiscussions] = useState([]);
  const [filters, setFilters] = useState({ search: "", tag: "", category: "", sort: "latest" });
  const [loading, setLoading] = useState(true);
  const load = async () => { setLoading(true); const { data } = await api.get("/discussions", { params: filters }); setDiscussions(data); setLoading(false); };
  useEffect(() => { const id = setTimeout(load, 300); return () => clearTimeout(id); }, [filters]);
  const tags = useMemo(() => [...new Set(discussions.flatMap(d => d.tags || []))].slice(0, 10), [discussions]);
  return <div className="grid xl:grid-cols-[1fr_340px] gap-6">
    <section>
      <div className="glass rounded-[2rem] p-6 mb-6 relative overflow-hidden">
        <div className="absolute right-8 top-8 h-24 w-24 bg-indigo-500/30 rounded-full blur-3xl animate-float" />
        <p className="text-indigo-200 font-bold flex items-center gap-2"><Sparkles size={18}/> Community Dashboard</p>
        <h1 className="text-3xl md:text-5xl font-black mt-2 max-w-3xl">Ask questions, share ideas, and chat with your community in real time.</h1>
        <div className="mt-6 grid sm:grid-cols-3 gap-3"><div className="glass rounded-3xl p-4"><Users className="text-indigo-300"/><p className="text-2xl font-black mt-2">Live</p><p className="text-sm text-slate-400">Community users</p></div><div className="glass rounded-3xl p-4"><MessageCircle className="text-pink-300"/><p className="text-2xl font-black mt-2">{discussions.length}</p><p className="text-sm text-slate-400">Discussions</p></div><div className="glass rounded-3xl p-4"><TrendingUp className="text-emerald-300"/><p className="text-2xl font-black mt-2">Active</p><p className="text-sm text-slate-400">Real-time chat</p></div></div>
      </div>
      <div className="glass rounded-[1.7rem] p-4 mb-5 grid md:grid-cols-[1fr_160px_150px] gap-3"><div className="relative"><Search className="absolute left-4 top-3.5 text-slate-400" size={18}/><input className="input pl-11" placeholder="Search discussions, tags, content..." value={filters.search} onChange={e=>setFilters({...filters,search:e.target.value})}/></div><select className="input" value={filters.category} onChange={e=>setFilters({...filters,category:e.target.value})}><option value="">All Categories</option><option>MERN</option><option>Frontend</option><option>Backend</option><option>Real-Time</option><option>Career</option></select><select className="input" value={filters.sort} onChange={e=>setFilters({...filters,sort:e.target.value})}><option value="latest">Latest</option><option value="popular">Popular</option><option value="oldest">Oldest</option></select></div>
      <div className="space-y-4">{loading ? <p className="text-slate-400">Loading discussions...</p> : discussions.length === 0 ? <div className="glass rounded-[2rem] p-8 text-center"><p className="font-black text-xl">No discussions found</p><p className="text-slate-400 mt-2">Create the first discussion using real input fields.</p><Link to="/create" className="btn-primary inline-block mt-5">Create Discussion</Link></div> : discussions.map(d => <DiscussionCard key={d._id} discussion={d} />)}</div>
    </section>
    <aside className="space-y-5"><div className="glass rounded-[2rem] p-5"><h3 className="font-black flex items-center gap-2"><Hash size={18}/> Popular Tags</h3><div className="flex flex-wrap gap-2 mt-4">{tags.length === 0 ? <p className="text-sm text-slate-400">Tags appear after posts.</p> : tags.map(t => <button key={t} onClick={()=>setFilters({...filters,tag:t})} className="px-3 py-2 rounded-full bg-white/8 text-sm hover:bg-indigo-500/20">#{t}</button>)}</div></div><div className="glass rounded-[2rem] p-5"><h3 className="font-black">Proof Features</h3><ul className="mt-3 space-y-2 text-sm text-slate-300"><li>✓ JWT Authentication</li><li>✓ Dynamic MongoDB posts</li><li>✓ Real comments</li><li>✓ Socket.IO live chat</li><li>✓ Notifications</li><li>✓ Search and filters</li></ul></div></aside>
  </div>;
}

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Flag, MessageSquare, ThumbsDown, ThumbsUp } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function DiscussionDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [discussion, setDiscussion] = useState(null);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const load = async () => { const { data } = await api.get(`/discussions/${id}`); setDiscussion(data); setLoading(false); };
  useEffect(() => { load(); }, [id]);
  const addComment = async (e) => { e.preventDefault(); if (!comment.trim()) return; const { data } = await api.post(`/discussions/${id}/comments`, { content: comment }); setDiscussion(prev => ({ ...prev, comments: [...prev.comments, data] })); setComment(""); };
  const vote = async (type) => { const { data } = await api.post(`/discussions/${id}/vote`, { type }); setDiscussion(prev => ({ ...prev, score: data.score })); };
  const flag = async () => { const reason = prompt("Reason for flagging this discussion:"); if (reason) await api.post(`/discussions/${id}/flag`, { reason }); alert("Flag submitted for moderation."); };
  if (loading) return <p className="text-slate-400">Loading...</p>;
  return <div className="grid xl:grid-cols-[1fr_320px] gap-6">
    <section className="space-y-5">
      <article className="glass rounded-[2rem] p-7 shadow-glow">
        <div className="flex flex-wrap gap-2 mb-4"><span className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200">{discussion.category}</span>{discussion.tags?.map(t => <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/8">#{t}</span>)}</div>
        <h1 className="text-3xl md:text-5xl font-black">{discussion.title}</h1>
        <div className="flex items-center gap-3 my-5"><img src={discussion.author?.avatar} className="h-12 w-12 rounded-2xl"/><div><p className="font-bold">{discussion.author?.name}</p><p className="text-xs text-slate-400 capitalize">{discussion.author?.role} • {discussion.views} views</p></div></div>
        <p className="text-slate-200 whitespace-pre-wrap leading-7">{discussion.content}</p>
        <div className="flex flex-wrap gap-3 mt-6"><button onClick={()=>vote("up")} className="btn-secondary flex gap-2 items-center"><ThumbsUp size={16}/> Upvote</button><button onClick={()=>vote("down")} className="btn-secondary flex gap-2 items-center"><ThumbsDown size={16}/> Downvote</button><button onClick={flag} className="btn-secondary flex gap-2 items-center"><Flag size={16}/> Flag</button><span className="btn-secondary">Score: {discussion.score}</span></div>
      </article>
      <div className="glass rounded-[2rem] p-6">
        <h2 className="font-black text-2xl flex items-center gap-2"><MessageSquare/> Comments</h2>
        <form onSubmit={addComment} className="mt-5 flex gap-3"><input className="input" placeholder={`Comment as ${user?.name}`} value={comment} onChange={e=>setComment(e.target.value)}/><button className="btn-primary">Post</button></form>
        <div className="mt-6 space-y-4">{discussion.comments?.length === 0 && <p className="text-slate-400">No comments yet. Add the first one.</p>}{discussion.comments?.map(c => <div key={c._id} className="rounded-3xl bg-white/6 border border-white/10 p-4"><div className="flex items-center gap-3 mb-2"><img src={c.author?.avatar} className="h-9 w-9 rounded-xl"/><div><p className="font-bold text-sm">{c.author?.name}</p><p className="text-xs text-slate-500">{new Date(c.createdAt).toLocaleString()}</p></div></div><p className="text-slate-200">{c.content}</p></div>)}</div>
      </div>
    </section>
    <aside className="glass rounded-[2rem] p-5 h-fit"><h3 className="font-black">Discussion Room</h3><p className="text-sm text-slate-400 mt-2">Open the Real-Time Chat page and use room name:</p><p className="mt-3 rounded-2xl bg-indigo-500/15 p-3 font-mono text-sm">discussion-{id}</p><p className="text-sm text-slate-400 mt-4">This lets users chat live about this specific topic.</p></aside>
  </div>;
}

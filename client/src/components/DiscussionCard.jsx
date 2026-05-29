import { Link } from "react-router-dom";
import { Eye, MessageSquare, ThumbsUp } from "lucide-react";

export default function DiscussionCard({ discussion }) {
  return <Link to={`/discussion/${discussion._id}`} className="glass card-hover rounded-[1.7rem] p-5 block">
    <div className="flex items-start gap-4">
      <img src={discussion.author?.avatar} className="h-12 w-12 rounded-2xl bg-slate-800" />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap gap-2 mb-2"><span className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200">{discussion.category}</span>{discussion.tags?.map(t => <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/8 text-slate-300">#{t}</span>)}</div>
        <h3 className="text-xl font-black mb-2 line-clamp-2">{discussion.title}</h3>
        <p className="text-slate-300 line-clamp-2 text-sm">{discussion.content}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400"><span>by {discussion.author?.name}</span><span className="flex items-center gap-1"><ThumbsUp size={14}/> {discussion.score || 0}</span><span className="flex items-center gap-1"><MessageSquare size={14}/> {discussion.commentCount || 0}</span><span className="flex items-center gap-1"><Eye size={14}/> {discussion.views || 0}</span></div>
      </div>
    </div>
  </Link>;
}

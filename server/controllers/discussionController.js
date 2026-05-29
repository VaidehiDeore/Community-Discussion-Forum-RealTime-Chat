import Discussion from "../models/Discussion.js";
import Comment from "../models/Comment.js";
import Notification from "../models/Notification.js";

export const createDiscussion = async (req, res) => {
  const { title, content, category, tags } = req.body;
  if (!title || !content) return res.status(400).json({ message: "Title and content are required." });

  const tagArray = typeof tags === "string" ? tags.split(",").map(t => t.trim().toLowerCase()).filter(Boolean) : tags || [];
  const discussion = await Discussion.create({ title, content, category: category || "General", tags: tagArray, author: req.user._id });
  const populated = await discussion.populate("author", "name avatar role reputation");
  res.status(201).json(populated);
};

export const getDiscussions = async (req, res) => {
  const { search = "", tag = "", category = "", sort = "latest" } = req.query;
  const query = {};
  if (search) query.$text = { $search: search };
  if (tag) query.tags = tag.toLowerCase();
  if (category) query.category = category;

  let sortQuery = { createdAt: -1 };
  if (sort === "popular") sortQuery = { upvotes: -1, views: -1 };
  if (sort === "oldest") sortQuery = { createdAt: 1 };

  const discussions = await Discussion.find(query).populate("author", "name avatar role reputation").sort(sortQuery);
  const withCounts = await Promise.all(discussions.map(async d => ({
    ...d.toObject(),
    score: d.upvotes.length - d.downvotes.length,
    commentCount: await Comment.countDocuments({ discussion: d._id })
  })));
  res.json(withCounts);
};

export const getDiscussionById = async (req, res) => {
  const discussion = await Discussion.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true })
    .populate("author", "name avatar role reputation bio");
  if (!discussion) return res.status(404).json({ message: "Discussion not found." });
  const comments = await Comment.find({ discussion: discussion._id }).populate("author", "name avatar role").sort({ createdAt: 1 });
  res.json({ ...discussion.toObject(), score: discussion.upvotes.length - discussion.downvotes.length, comments });
};

export const updateDiscussion = async (req, res) => {
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) return res.status(404).json({ message: "Discussion not found." });
  if (discussion.author.toString() !== req.user._id.toString() && req.user.role === "member") {
    return res.status(403).json({ message: "You can update only your own discussion." });
  }
  const { title, content, category, tags } = req.body;
  discussion.title = title || discussion.title;
  discussion.content = content || discussion.content;
  discussion.category = category || discussion.category;
  if (tags) discussion.tags = typeof tags === "string" ? tags.split(",").map(t => t.trim().toLowerCase()).filter(Boolean) : tags;
  await discussion.save();
  res.json(await discussion.populate("author", "name avatar role reputation"));
};

export const deleteDiscussion = async (req, res) => {
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) return res.status(404).json({ message: "Discussion not found." });
  if (discussion.author.toString() !== req.user._id.toString() && req.user.role === "member") {
    return res.status(403).json({ message: "You can delete only your own discussion." });
  }
  await Comment.deleteMany({ discussion: discussion._id });
  await discussion.deleteOne();
  res.json({ message: "Discussion deleted successfully." });
};

export const voteDiscussion = async (req, res) => {
  const { type } = req.body;
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) return res.status(404).json({ message: "Discussion not found." });

  discussion.upvotes = discussion.upvotes.filter(id => id.toString() !== req.user._id.toString());
  discussion.downvotes = discussion.downvotes.filter(id => id.toString() !== req.user._id.toString());

  if (type === "up") discussion.upvotes.push(req.user._id);
  if (type === "down") discussion.downvotes.push(req.user._id);
  await discussion.save();

  if (type === "up" && discussion.author.toString() !== req.user._id.toString()) {
    await Notification.create({ recipient: discussion.author, sender: req.user._id, type: "vote", title: "New upvote", message: `${req.user.name} upvoted your discussion`, discussion: discussion._id });
  }
  res.json({ score: discussion.upvotes.length - discussion.downvotes.length });
};

export const flagDiscussion = async (req, res) => {
  const { reason } = req.body;
  const discussion = await Discussion.findByIdAndUpdate(req.params.id, { isFlagged: true, flagReason: reason || "Flagged by user" }, { new: true });
  res.json(discussion);
};

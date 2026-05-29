import Notification from "../models/Notification.js";

export const getNotifications = async (req, res) => {
  const notifications = await Notification.find({ recipient: req.user._id }).populate("sender", "name avatar").sort({ createdAt: -1 }).limit(50);
  res.json(notifications);
};

export const markAsRead = async (req, res) => {
  const notification = await Notification.findOneAndUpdate({ _id: req.params.id, recipient: req.user._id }, { isRead: true }, { new: true });
  res.json(notification);
};

export const markAllAsRead = async (req, res) => {
  await Notification.updateMany({ recipient: req.user._id }, { isRead: true });
  res.json({ message: "All notifications marked as read." });
};

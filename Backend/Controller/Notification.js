import Notification from "../Model/Notification.js";

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.json(notifications);

  } catch (error) {
    console.error("Notification Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

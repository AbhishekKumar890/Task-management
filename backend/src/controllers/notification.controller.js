import { HTTP_STATUS } from "../constants/statusCode.js";
import { Notification } from "../models/index.js";

export const getNotificationForCurrentUser = async (req, res) => {
  try {
    const user = req.user;
    const notifications = await Notification.find({ user: user._id }).sort({ createdAt: -1 });
    res.status(HTTP_STATUS.OK).json(notifications);
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

export const shallowUpdateNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { read: true },
      { new: true }
    );

    if (!notification) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ error: 'Notification not found' });
    }

    res.status(HTTP_STATUS.OK).json(notification);
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

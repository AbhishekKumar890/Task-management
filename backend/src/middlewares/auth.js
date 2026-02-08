import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { HTTP_STATUS } from '../constants/statusCode.js';

export const authenticate = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ error: 'User not found' });
    }

    req.user = user;
    req.token = token;

    next();
  } catch (error) {
    res.status(HTTP_STATUS.UNAUTHORIZED).json({ error: error.message });
  }
};

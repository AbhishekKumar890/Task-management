import { cookieOptions } from '../constants/config.js';
import { HTTP_STATUS } from '../constants/statusCode.js';
import { User } from '../models/index.js'
import jwt from 'jsonwebtoken';

export const authLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ error: 'User not found' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({ error: 'Invalid credentials' });
    }

    const authTokenDuration = `${process.env.JWT_EXPIRES_IN_DAYS}d`;
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: authTokenDuration });

    res.status(HTTP_STATUS.OK).
      json({
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role
        }
      });
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

export const authRegister = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error('Email already exists');
    }

    const user = new User({
      email,
      password,
      role: role || 'user'
    });

    await user.save();

    res.status(HTTP_STATUS.CREATED).json({
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: 'Email already exists' });
    }
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

export const getLoginUserInfo = (req, res) => {
  try {
    const user = req.user;
    res.status(HTTP_STATUS.OK).json({
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

import { HTTP_STATUS } from "../constants/statusCode.js";
import { User } from "../models/index.js";
import { ROLES } from "../utils/constants.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(HTTP_STATUS.OK).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
}

export const createUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error('Email already exists');
    }

    const user = new User({
      email,
      password,
      role: role || ROLES.USER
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
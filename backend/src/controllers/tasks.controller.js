import { HTTP_STATUS } from "../constants/statusCode.js";
import { Task, Stage, Notification } from "../models/index.js";

export const getAllTasks = async (req, res) => {
  try {
    const user = req.user;
    let query = {};

    if (req.user.role !== 'admin') {
      query.assignedTo = user._id;
    }

    const tasks = await Task.find(query)
      .populate('stage')
      .populate('assignedTo', 'email');

    res.status(HTTP_STATUS.OK).json(tasks);
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: 'Server error' });
  }
}

export const createTask = async (req, res) => {
  try {
    const { title, description, stageId, assignedTo } = req.body;

    const stage = await Stage.findById(stageId);
    if (!stage) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ error: 'Stage not found' });
    }

    const task = new Task({
      title,
      description: description,
      stage: stageId,
      assignedTo
    });

    await task.save();

    // Create notification for assigned user
    const notification = new Notification({
      user: assignedTo,
      message: `You have been assigned a new task: "${title}" in stage "${stage.name}"`
    });
    await notification.save();

    const populatedTask = await Task.findById(task._id)
      .populate('stage')
      .populate('assignedTo', 'email');

    res.status(HTTP_STATUS.CREATED).json(populatedTask);
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

export const shallowUpdateTask = async (req, res) => {
  try {
    const user = req.user;
    const { stageId } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ error: 'Task not found' });
    }

    // Check if user is admin or assigned to this task
    if (user.role !== 'admin' && task.assignedTo.toString() !== user._id.toString()) {
      return res.status(HTTP_STATUS.FORBIDDEN).json({ error: 'Not authorized to update this task' });
    }

    const stage = await Stage.findById(stageId);
    if (!stage) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ error: 'Stage not found' });
    }

    task.stage = stageId;
    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate('stage')
      .populate('assignedTo', 'email');

    res.status(HTTP_STATUS.OK).json(updatedTask);
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

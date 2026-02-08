import { HTTP_STATUS } from "../constants/statusCode.js";
import { Stage } from "../models/index.js";

export const getAllStages = async (req, res) => {
  try {
    const stages = await Stage.find().sort({ order: 1 });
    res.status(HTTP_STATUS.OK).json(stages);
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: 'Server error' });
  }
}

export const createStage = async (req, res) => {
  try {
    const { name, order } = req.body;

    const stageCount = await Stage.countDocuments();
    const stage = new Stage({
      name,
      order: order !== undefined ? order : stageCount
    });

    await stage.save();
    res.status(HTTP_STATUS.CREATED).json(stage);
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

export const shallowUpdateStage = async (req, res) => {
  try {
    const { name, order } = req.body;
    const stage = await Stage.findByIdAndUpdate(
      req.params.id,
      { name, order },
      { new: true }
    );

    if (!stage) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({ error: 'Stage not found' });
    }

    res.json(stage);
  } catch (error) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: error.message });
  }
}

import mongoose from 'mongoose';
const { Schema, model, models } = mongoose;

const stageSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  order: {
    type: Number,
    required: true,
    default: 0
  }
}, {
  timestamps: true
});

export default models.Stage || model('Stage', stageSchema);

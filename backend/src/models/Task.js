import mongoose from 'mongoose';
const { Schema, model, models } = mongoose;

const taskSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  stage: {
    type: Schema.Types.ObjectId,
    ref: 'Stage',
    required: true
  },
  assignedTo: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

export default models.Task || model('Task', taskSchema);

import { useState } from 'react';
import TaskCard from './TaskCard';
import { tasksAPI } from '../services/api';

const TaskBoard = ({ tasks, stages, onTaskUpdate, currentUser }) => {
  const [draggingTask, setDraggingTask] = useState(null);

  const canDragTask = (task) => {
    // Admin can drag any task, user can only drag their own
    return currentUser.role === 'admin' ||
      task.assignedTo?._id === currentUser.id;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = async (e, stageId) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');

    const taskId = e.dataTransfer.getData('taskId');
    if (!taskId) return;

    try {
      await tasksAPI.updateStage(taskId, stageId);
      onTaskUpdate && onTaskUpdate();
    } catch (error) {
      console.error('Failed to update task stage:', error);
      alert('Failed to move task');
    }

    setDraggingTask(null);
  };

  const getTasksForStage = (stageId) => {
    return tasks.filter(task => task.stage?._id === stageId);
  };

  return (
    <div className="task-board">
      {stages.map(stage => (
        <div
          key={stage._id}
          className="stage-column"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, stage._id)}
        >
          <h3 className="stage-title">{stage.name}</h3>
          <div className="stage-tasks">
            {getTasksForStage(stage._id).map(task => (
              <TaskCard
                key={task._id}
                task={task}
                canDrag={canDragTask(task)}
                onDragStart={setDraggingTask}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskBoard;

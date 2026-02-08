const TaskCard = ({ task, canDrag, onDragStart }) => {
  const handleDragStart = (e) => {
    if (!canDrag) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('taskId', task._id);
    onDragStart && onDragStart(task);
  };

  return (
    <div
      className={`task-card ${canDrag ? 'draggable' : 'not-draggable'}`}
      draggable={canDrag}
      onDragStart={handleDragStart}
    >
      <h4 className="task-title">{task.title}</h4>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      <div className="task-assignee">
        <span>👤 {task.assignedTo?.email || 'Unassigned'}</span>
      </div>
    </div>
  );
};

export default TaskCard;

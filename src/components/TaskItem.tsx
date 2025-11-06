import React from "react";
import type { TaskItemProps } from "../types";

export const TaskItem: React.FC<TaskItemProps> =({
    task,
    onStatusChange,
    onDelete
}) => {
    const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-red-100 text-red-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 font-semibold';
      case 'medium':
        return 'text-yellow-600 font-semibold';
      default:
        return 'text-green-600 font-semibold';
    }
  };

  return (
    <div className="bg-white text-black p-4 rounded-lg shadow-md mb-4 flex flex-col gap-2">
      <h3 className="font-bold text-lg">{task.title}</h3>
      <p>{task.description}</p>

      <p className={getPriorityColor(task.priority)}>Priority: {task.priority}</p>
      <p className="text-sm text-gray-600">Due: {task.dueDate}</p>

      <div className="flex items-center gap-2 mt-2">
        <span className={`px-2 py-1 rounded ${getStatusColor(task.status)}`}>
          {task.status}
        </span>
        <select
          className="border rounded p-1 text-sm"
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as any)}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button
          onClick={() => onDelete(task.id)}
          className="ml-auto bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
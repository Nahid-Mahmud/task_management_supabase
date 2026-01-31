import React from 'react';

interface Task {
  id: string;
  title: string;
  description: string;
}

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onEdit, onDelete }) => {
  if (!tasks.length) {
    return <div className="text-center text-gray-500">No tasks found.</div>;
  }
  return (
    <ul className="space-y-4">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="bg-white dark:bg-neutral-900 rounded-lg shadow p-4 flex flex-col gap-2"
        >
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">{task.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">
                {task.description}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={() => onEdit(task)}
              >
                Edit
              </button>
              <button
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                onClick={() => onDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;

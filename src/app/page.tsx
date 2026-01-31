'use client';
import { useState } from 'react';
import AddTaskForm from '../components/AddTaskForm';
import EditTaskForm from '../components/EditTaskForm';
import TaskList from '../components/TaskList';
import { useTasks, Task, TaskInput } from '@/hooks/useTasks';
import PlusIcon from '@/icons/PlusIcon';

export default function Home() {
  const { tasks, loading, error, addTask, editTask, deleteTask } = useTasks();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editTaskData, setEditTaskData] = useState<Task | null>(null);

  const openEdit = (task: Task) => {
    setEditTaskData(task);
    setIsEditOpen(true);
  };

  const handleAddTask = async (task: TaskInput) => {
    setIsAddOpen(false);
    await addTask(task);
  };

  const handleEditTask = async (task: Task) => {
    setIsEditOpen(false);
    await editTask(task);
    setEditTaskData(null);
  };

  const handleDeleteTask = async (id: string) => {
    await deleteTask(id);
  };

  return (
    <main className="max-w-2xl mx-auto py-14 px-6 bg-white/80 rounded-2xl shadow-2xl min-h-[80vh] flex flex-col items-center">
      <h1 className="text-4xl font-extrabold mb-8 text-center bg-linear-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg tracking-tight">
        Task Management
      </h1>
      <button
        className="mb-8 px-6 flex items-center justify-center py-3 bg-linear-to-r from-green-400 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 hover:from-green-500 hover:to-blue-600 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-200"
        onClick={() => setIsAddOpen(true)}
        aria-label="Add Task"
      >
        <span className="inline-flex items-center gap-2">
          <PlusIcon className="w-5 h-5" />
          Add Task
        </span>
      </button>
      {loading ? (
        <div className="w-full flex justify-center items-center py-8">
          <span className="text-lg text-gray-500">Loading tasks...</span>
        </div>
      ) : error ? (
        <div className="w-full flex justify-center items-center py-8">
          <span className="text-lg text-red-500">{error}</span>
        </div>
      ) : (
        <div className="w-full">
          <TaskList
            tasks={tasks}
            onEdit={openEdit}
            onDelete={handleDeleteTask}
          />
        </div>
      )}
      <AddTaskForm
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAddTask={handleAddTask}
      />
      <EditTaskForm
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        task={editTaskData}
        onEditTask={handleEditTask}
      />
    </main>
  );
}

import { useState, useCallback } from 'react';
import supabase from '@/config/supabase';
import { toast } from 'sonner';

export interface Task {
  id: string;
  title: string;
  description: string;
}

export type TaskInput = Pick<Task, 'title' | 'description'>;

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all tasks from Supabase
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('tasks')
      .select('id, title, description')
      .order('created_at', { ascending: false });
    if (error) {
      setError('Failed to fetch tasks');
      toast.error('Failed to fetch tasks');
    } else {
      setTasks(data || []);
    }
    setLoading(false);
  }, []);

  // Initial fetch
  useState(() => {
    fetchTasks();
  });

  // Optimistic Add
  const addTask = async (task: TaskInput) => {
    const optimisticTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      ...task,
    };
    setTasks((prev) => [optimisticTask, ...prev]);
    const { data, error } = await supabase
      .from('tasks')
      .insert({ ...task })
      .select('*')
      .single();
    if (error || !data) {
      setTasks((prev) => prev.filter((t) => t.id !== optimisticTask.id));
      toast.error('Failed to add task');
    } else {
      setTasks((prev) => [
        data,
        ...prev.filter((t) => t.id !== optimisticTask.id),
      ]);
      toast.success('Task added successfully');
    }
  };

  // Optimistic Edit
  const editTask = async (task: Task) => {
    const prevTasks = [...tasks];
    setTasks((prev) => prev.map((t) => (t.id === task.id ? task : t)));
    const { error } = await supabase
      .from('tasks')
      .update({ ...task })
      .eq('id', task.id);
    if (error) {
      setTasks(prevTasks);
      toast.error('Failed to update task');
    } else {
      toast.success('Task updated successfully');
    }
  };

  // Optimistic Delete
  const deleteTask = async (id: string) => {
    const prevTasks = [...tasks];
    setTasks((prev) => prev.filter((t) => t.id !== id));
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) {
      setTasks(prevTasks);
      toast.error('Failed to delete task');
    } else {
      toast.success('Task deleted successfully');
    }
  };

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    editTask,
    deleteTask,
    setTasks,
  };
}

import { useEffect, useState } from "react";
import type { Task } from "../types/Task";

import {
  subscribeToTasks,
  addTask,
  toggleTask,
  deleteTask,
  editTask
} from "../api/tasks";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  /* ================================
     📡 REAL-TIME SUBSCRIPTION
  ================================= */
  useEffect(() => {
    const unsubscribe = subscribeToTasks((data) => {
      setTasks(data as Task[]);
    });

    // cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  /* ================================
     ➕ ADD TASK
  ================================= */
  const handleAdd = async (title: string) => {
    await addTask(title);
  };

  /* ================================
     🔁 TOGGLE TASK
  ================================= */
  const handleToggle = async (task: Task) => {
    await toggleTask(task.id, !task.completed);
  };

  /* ================================
     ✏️ EDIT TASK
  ================================= */
  const handleEdit = async (id: string, title: string) => {
    await editTask(id, title);
  };

  /* ================================
     🗑 DELETE TASK
  ================================= */
  const handleDelete = async (id: string) => {
    await deleteTask(id);
  };

  return {
    tasks,
    handleAdd,
    handleToggle,
    handleEdit,
    handleDelete
  };
};
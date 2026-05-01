/* ================================
   📋 TASK LIST COMPONENT
   Renders all tasks using TaskItem
================================ */

import type { Task } from "../types/Task";
import TaskItem from "./TaskItem";

/* ================================
   🧩 COMPONENT PROPS DEFINITION
================================ */
interface Props {
  tasks: Task[];

  // 🔁 Toggle task completion status
  onToggle: (task: Task) => void;

  // 🗑 Delete task by ID
  onDelete: (id: string) => void;

  // ✏️ Edit task title
  onEdit: (id: string, title: string) => void;
}

/* ================================
   📋 TASK LIST RENDER COMPONENT
================================ */
const TaskList = ({ tasks, onToggle, onDelete, onEdit }: Props) => {
  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit} // required for edit functionality
        />
      ))}
    </div>
  );
};

export default TaskList;
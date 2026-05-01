/* ================================
   📌 TASK MODEL IMPORT
================================ */
import type { Task } from "../types/Task";

/* ================================
   🧩 PROPS INTERFACE
   Defines data and actions passed
   into this component
================================ */
interface Props {
  task: Task;

  // 🔁 Toggle task completion state
  onToggle: (task: Task) => void;

  // 🗑 Delete task by ID
  onDelete: (id: string) => void;

  // ✏️ Edit task title
  onEdit: (id: string, title: string) => void;
}

/* ================================
   📋 TASK ITEM COMPONENT
   - Represents a single task row
   - Handles toggle, edit, delete actions
================================ */
const TaskItem = ({ task, onToggle, onDelete, onEdit }: Props) => {

  /* ================================
     ✏️ HANDLE EDIT ACTION
     - Prompts user for new title
     - Sends updated value to parent/Firebase
  ================================= */
  const handleEdit = () => {
    const newTitle = prompt("Edit task:", task.title);

    // Validate input before updating
    if (newTitle && newTitle.trim() !== "") {
      onEdit(task.id, newTitle.trim());
    }
  };

  return (
    <div className="task-item">

      {/* ================================
         📌 TASK TITLE
         - Click to toggle completion
         - Strikethrough if completed
      ================================= */}
      <span
        onClick={() => onToggle(task)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {task.title}
      </span>

      {/* ================================
         🔘 ACTION BUTTONS
         Edit + Delete controls
      ================================= */}
      <div className="task-buttons">

        {/* ✏️ EDIT TASK */}
        <button onClick={handleEdit}>
          Edit
        </button>

        {/* 🗑 DELETE TASK */}
        <button onClick={() => onDelete(task.id)}>
          Delete
        </button>

      </div>

    </div>
  );
};

export default TaskItem;
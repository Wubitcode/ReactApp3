/* ================================
   📌 ADD TASK FORM COMPONENT
   - Handles user input for new tasks
   - Sends data to parent (Firebase layer)
================================ */

import { useState } from "react";

/* ================================
   📌 PROPS INTERFACE
================================ */
interface Props {
  // ➕ Function to add a new task
  onAdd: (title: string) => void;
}

/* ================================
   🧩 ADD TASK FORM COMPONENT
================================ */
const AddTaskForm = ({ onAdd }: Props) => {

  // ✍️ Local state for input field
  const [title, setTitle] = useState("");

  /* ================================
     📤 FORM SUBMIT HANDLER
     - Prevents page reload
     - Validates input
     - Sends data to parent
     - Clears input field
  ================================= */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ❌ Prevent empty or whitespace-only tasks
    if (!title.trim()) return;

    // ➕ Send new task to parent (Firebase handler)
    onAdd(title.trim());

    // 🧹 Reset input after submit
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">

      {/* ================================
         ✍️ CONTROLLED INPUT FIELD
         - Syncs UI with React state
      ================================= */}
      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* ================================
         ➕ SUBMIT BUTTON
         - Triggers form submission
      ================================= */}
      <button type="submit" className="add-btn">
        Add
      </button>

    </form>
  );
};

export default AddTaskForm;
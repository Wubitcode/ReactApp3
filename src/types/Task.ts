/* ================================
   📝 TASK MODEL (TYPE DEFINITION)
   Defines the structure of a Task object
================================ */
export interface Task {
  // Unique identifier for each task (usually from Firebase or UUID)
  id: string;

  // The task description or title shown in the UI
  title: string;

  // Task completion status (true = done, false = pending)
  completed: boolean;
}
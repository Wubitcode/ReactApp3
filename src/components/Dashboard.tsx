/* ================================
   📊 DASHBOARD COMPONENT
   - Displays real-time task statistics
   - Provides quick overview of progress
================================ */

import type { Task } from "../types/Task";

/* ================================
   📌 PROPS INTERFACE
================================ */
interface Props {
  tasks: Task[];
}

/* ================================
   📊 DASHBOARD COMPONENT
================================ */
const Dashboard = ({ tasks }: Props) => {

  // ✔️ Count completed tasks
  const completed = tasks.filter((t) => t.completed).length;

  // 📦 Total number of tasks
  const total = tasks.length;

  return (
    <div className="dashboard">

      {/* ================================
         📦 TOTAL TASKS
      ================================= */}
      <div className="stat-card">
        <p>Total</p>
        <h3>{total}</h3>
      </div>

      {/* ================================
         ✔ COMPLETED TASKS
      ================================= */}
      <div className="stat-card">
        <p>Completed</p>
        <h3>{completed}</h3>
      </div>

      {/* ================================
         ⏳ REMAINING TASKS
      ================================= */}
      <div className="stat-card">
        <p>Remaining</p>
        <h3>{total - completed}</h3>
      </div>

    </div>
  );
};

export default Dashboard;
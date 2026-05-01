import { useTasks } from "./hooks/useTasks";
import TaskList from "./components/TaskList";
import AddTaskForm from "./components/AddTaskForm";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";


function App() {
  const { tasks, handleAdd, handleToggle, handleDelete, handleEdit } = useTasks();

  return (
    <div className="app-container">

      {/* ================================
         🧭 NAVBAR (TOP)
      ================================= */}
      <Navbar />

      {/* ================================
         📦 MAIN CARD CONTENT
      ================================= */}
      <div className="card">

        {/* 📊 Dashboard replaces manual stats */}
        <Dashboard tasks={tasks} />

        {/* ➕ Add Task */}
        <AddTaskForm onAdd={handleAdd} />

        {/* 📋 Task List */}
        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />

      </div>

      {/* ================================
         🧾 FOOTER (BOTTOM)
      ================================= */}
      <Footer />

    </div>
  );
}
export default App;
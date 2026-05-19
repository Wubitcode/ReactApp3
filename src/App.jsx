import { useState } from "react";
import { useTasks } from "./hooks/useTasks";
import TaskList from "./components/TaskList";
import AddTaskForm from "./components/AddTaskForm";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";

import { registerUser, loginUser, logoutUser } from "./auth";

function App() {
  // TASKS
  const { tasks, handleAdd, handleToggle, handleDelete, handleEdit } = useTasks();

  // AUTH
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  const handleSignup = async () => {
    try {
      const result = await registerUser(email, password);
      setUser(result.user);
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleLogin = async () => {
    try {
      const result = await loginUser(email, password);
      setUser(result.user);
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <div className="app-container">

      <Navbar />

      {/* ================= AUTH SECTION ================= */}
      <div className="auth-box">
        <h2>Firebase Auth</h2>

        <input
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSignup}>Sign Up</button>
        <button onClick={handleLogin}>Login</button>
        <button onClick={handleLogout}>Logout</button>

        {user && <p>Logged in as: {user.email}</p>}
      </div>

      {/* ================= TASK APP ================= */}
      <div className="card">

        <Dashboard tasks={tasks} />

        <AddTaskForm onAdd={handleAdd} />

        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />

      </div>

      <Footer />
    </div>
  );
}

export default App;
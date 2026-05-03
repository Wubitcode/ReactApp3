📝 React Task Manager

A high-performance, real-time task management system built with React, TypeScript, and Firebase. This application features a modular architecture, custom state management hooks, and a responsive interface designed for efficient productivity tracking.

🚀 Key Features

Real-time Synchronization: Leverages Firebase Firestore for instant data persistence across sessions.

Dynamic Dashboard: Integrated statistics panel to track task completion rates and productivity metrics.

Full CRUD Operations: Seamlessly create, edit, delete, and toggle task statuses.

Custom Hook Logic: Centralized business logic using useTasks for clean, reusable state management.

Responsive UI: Optimized for both desktop and mobile environments with a modern, high-contrast aesthetic.

🛠️ Tech Stack

Frontend: React 18 (TypeScript)

Build Tool: Vite (Hot Module Replacement enabled)

Backend-as-a-Service: Firebase (Cloud Firestore)

Styling: CSS3 / Modern Flexbox & Grid

Linting: ESLint with TypeScript-specific rules

📁 Project Structure

Plaintext

src/
├── components/          # Functional UI components
│   ├── Navbar.tsx       # Navigation & Brand identity
│   ├── Footer.tsx       # Application metadata
│   ├── Dashboard.tsx    # Task statistics & metrics logic
│   ├── TaskList.tsx     # Mapping and rendering task items
│   └── AddTaskForm.tsx  # Input handling and validation
├── hooks/               # Custom Logic
│   └── useTasks.tsx     # Firebase interaction & State management
├── App.tsx              # Main application entry
├── App.css              # Global layout styles
└── index.css            # Root-level styles & variables

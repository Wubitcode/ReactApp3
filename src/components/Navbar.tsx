

/* ================================
   🧭 NAVBAR COMPONENT
   - Top navigation header
   - Displays app branding
   - Reserved space for future actions
================================ */

const Navbar = () => {
  return (
    <header className="navbar">

      {/* ================================
         🏷️ APP LOGO / TITLE
         - Main brand identity of the app
      ================================= */}
      <h2 className="logo">Task Logger</h2>

      {/* ================================
         ⚙️ NAV ACTIONS (FUTURE USE)
         - Placeholder for features like:
           • Dark mode toggle
           • User profile
           • Notifications
      ================================= */}
      <div className="nav-actions">
        {/* Future interactive controls go here */}
      </div>

    </header>
  );
};

export default Navbar;

import "../style/sidebar.css";
import { useState } from "react";


function Sidebar({ onLogout, activeView, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>

        <h2 className="sidebar-logo">TodoFlow</h2>

        <p className="sidebar-heading">WORKSPACE</p>

        <nav className="sidebar-nav">

          <button
            className={`sidebar-link ${activeView === "dashboard" ? "active" : ""}`}
            onClick={() => onNavigate("dashboard")}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={`sidebar-link ${activeView === "tasks" ? "active" : ""}`}
            onClick={() => onNavigate("tasks")}
          >
            <span>☷</span> My Tasks
          </button>

          <button
            className={`sidebar-link ${activeView === "completed" ? "active" : ""}`}
            onClick={() => onNavigate("completed")}
          >
            <span>✓</span> Completed
          </button>

          <button
            className={`sidebar-link ${activeView === "pending" ? "active" : ""}`}
            onClick={() => onNavigate("pending")}
          >
            <span>◷</span> Pending
          </button>
          <button
            className={`sidebar-link ${activeView === "about" ? "active" : ""}`}
            onClick={() => onNavigate("about")}
          >
            <span>ⓘ</span> About
          </button>

        </nav>

        <p className="sidebar-heading">ACCOUNT</p>

        <nav className="sidebar-nav">

          <button
            className={`sidebar-link ${activeView === "settings" ? "active" : ""}`}
            onClick={() => onNavigate("settings")}
          >
            <span>⚙</span> Settings
          </button>

          <button
            className="sidebar-link logout"
            onClick={onLogout}
          >
            <span>⇥</span> Logout
          </button>

        </nav>

      </aside>
    </>
  );
}

export default Sidebar;

import { apiFetch } from "../utils/api";
import "./Sidebar.css";
import { NavLink, useLocation } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { getUserInitial } from "../utils/user";

function Sidebar() {
  const [followupCount, setFollowupCount] = useState(0);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("linkupTheme") || "light";
    } catch {
      return "light";
    }
  });
  const location = useLocation();

  // apply + save the theme whenever it changes
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("linkupTheme", theme);
    } catch {
      /* storage unavailable, theme still applies for this session */
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  const fetchFollowups = useCallback(async () => {
    try {
      const token = sessionStorage.getItem("connectlyToken");

      if (!token) {
        setFollowupCount(0);
        return;
      }

      const response = await apiFetch("/api/followups", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.status === 401) {
        setFollowupCount(0);
        return;
      }

      if (!response.ok) {
        throw new Error("Could not fetch follow-ups");
      }

      const data = await response.json();

      const followups = Array.isArray(data)
        ? data
        : data.followups || data.followUps || data.data || [];

      setFollowupCount(followups.length);
    } catch (error) {
      console.error("Sidebar follow-up error:", error);
    }
  }, []);

  useEffect(() => {
    fetchFollowups();

    window.addEventListener("followups-updated", fetchFollowups);

    return () => {
      window.removeEventListener("followups-updated", fetchFollowups);
    };
  }, [fetchFollowups, location.pathname]);

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">L</span>
        <span>LinkUp</span>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span>⌂</span> Overview
        </NavLink>

        <NavLink
          to="/contacts"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span>♧</span> Contacts
        </NavLink>

        <NavLink
          to="/followups"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span>◷</span> Follow-ups
          <span className="nav-badge">{followupCount}</span>
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span>▥</span> Analytics
        </NavLink>

        <button
          type="button"
          className="nav-item theme-toggle"
          onClick={toggleTheme}
        >
          <span>{theme === "light" ? "☾" : "☀"}</span>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>

        <NavLink
          to="/logout"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          <span>↪</span> Logout
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user-avatar">{getUserInitial()}</div>
        <div>
          <strong>My Workspace</strong>
          <small>Personal account</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

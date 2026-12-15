import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Logout.css";

function Logout() {
  const navigate = useNavigate();

  function stayLoggedIn() {
    navigate("/dashboard");
  }

  function confirmLogout() {
    sessionStorage.removeItem("connectlyToken");
    sessionStorage.removeItem("connectlyUser");
    navigate("/login", { replace: true });
  }

  // Pressing Esc keeps the user logged in
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        navigate("/dashboard");
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  return (
    <div className="logout-page">
      <div className="logout-blob logout-blob-1"></div>
      <div className="logout-blob logout-blob-2"></div>

      <div className="logout-card">
        <div className="logout-brand">
          <span className="logout-brand-icon">L</span>
          <span>LinkUp</span>
        </div>

        <div className="logout-icon">↪</div>

        <h1>Leaving so soon?</h1>

        <p>
          Your contacts and follow-ups are safe and will be right here
          when you come back. Do you want to stay or log out?
        </p>

        <button className="stay-btn" onClick={stayLoggedIn}>
          Stay Logged In
        </button>

        <button className="logout-confirm-btn" onClick={confirmLogout}>
          Yes, Log Me Out
        </button>

        <span className="logout-hint">
          Press <kbd>Esc</kbd> to go back
        </span>
      </div>
    </div>
  );
}

export default Logout;

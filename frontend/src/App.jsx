
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Contacts from "./pages/Contacts";
import FollowUps from "./pages/FollowUps";
import Analytics from "./pages/Analytics";
import Logout from "./pages/Logout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/signup" element={<Auth />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/contacts" element={<Contacts />} />
      <Route path="/followups" element={<FollowUps />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/logout" element={<Logout />} />
    </Routes>
  );
}

export default App;

import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import DiscoverSkills from "./pages/DiscoverSkills";
import Projects from "./pages/Projects";
import Sessions from "./pages/Sessions";
import Reviews from "./pages/Reviews";
import Notifications from "./pages/Notifications";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/skills" element={<DiscoverSkills />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/sessions" element={<Sessions />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/notifications" element={<Notifications />} />
    </Routes>
  );
}

export default App;
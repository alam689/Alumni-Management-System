import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppShell from "./components/AppShell";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ModuleHome from "./pages/ModuleHome";
import Directory from "./pages/Directory";
import Events from "./pages/Events";
import Donations from "./pages/Donations";
import Jobs from "./pages/Jobs";

/* Demo-only gate. Swap for real JWT/OAuth session handling. */
function RequireAuth({ authed, children }) {
  return authed ? children : <Navigate to="/" replace />;
}

export default function App() {
  const [authed, setAuthed] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login onLogin={() => setAuthed(true)} />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/app"
          element={
            <RequireAuth authed={authed}>
              <AppShell onLogout={() => setAuthed(false)} />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />

          {/* Deep pages — richer than the generic module layout. */}
          <Route path="directory" element={<Directory />} />
          <Route path="events" element={<Events />} />
          <Route path="donations" element={<Donations />} />
          <Route path="jobs" element={<Jobs />} />

          {/* Every other module renders the shared ModuleHome. */}
          <Route path=":moduleId" element={<ModuleHome />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

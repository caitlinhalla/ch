import { BrowserRouter as Router, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Resume from "./pages/Resume";
import Landing from "./pages/Landing";
import Writing from "./pages/Writing";
import Speaking from "./pages/Speaking";
import Projects from "./pages/Projects";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="resume" element={<Resume />} />
          <Route path="writing" element={<Writing />} />
          <Route path="speaking" element={<Speaking />} />
          <Route path="projects" element={<Projects />} />
          {/* Catch all for bad routes */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
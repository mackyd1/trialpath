import { Link, Route, Routes } from "react-router-dom";
import FunnelPage from "./FunnelPage";
import TrialPage from "./TrialPage";

export default function App() {
  return (
    <div className="shell">
      <header className="top">
        <Link to="/" className="brand">
          TrialPath
        </Link>
        <nav>
          <Link to="/">Guided trial</Link>
          <Link to="/funnel">Funnel</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<TrialPage />} />
          <Route path="/funnel" element={<FunnelPage />} />
        </Routes>
      </main>
    </div>
  );
}

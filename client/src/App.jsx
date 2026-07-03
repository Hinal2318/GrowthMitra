import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Festivals from "./pages/Festivals";
import Strategy from "./pages/Strategy";
import Insights from "./pages/Insights";
import MarketingTools from "./pages/MarketingTools";
import Settings from "./pages/Settings";
import Auth from "./pages/Auth";
import ProtectedRoute from "./utils/ProtectedRoute";
import Footer from "./components/Footer";

function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', width: '100%', height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto flex flex-col min-w-0 pt-16 lg:pt-0">
        <div style={{ flex: '1 1 auto' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/festivals" element={<Festivals />} />
            <Route path="/strategy" element={<Strategy />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/marketing" element={<MarketingTools />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/*" element={<Layout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
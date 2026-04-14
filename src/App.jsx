import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Zap, 
  Settings, 
  Plus, 
  MessageSquare, 
  ExternalLink,
  Bot
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Automations from './pages/Automations';

const SidebarItem = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className={`nav-item ${isActive ? 'active' : ''}`}>
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <aside className="sidebar">
          <div className="logo">
            <Zap size={28} fill="currentColor" />
            <span>PortalGestión</span>
          </div>
          
          <nav className="nav-links">
            <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
            <SidebarItem to="/projects" icon={FolderKanban} label="Proyectos" />
            <SidebarItem to="/automations" icon={Bot} label="Automatizaciones" />
          </nav>
          
          <div className="nav-links" style={{ justifyContent: 'flex-end', flex: 0 }}>
            <SidebarItem to="/settings" icon={Settings} label="Configuración" />
          </div>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/automations" element={<Automations />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

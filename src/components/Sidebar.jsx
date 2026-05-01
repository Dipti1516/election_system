import React from 'react';
import { NavLink } from 'react-router-dom';
import { MessageSquare, LayoutDashboard, HelpCircle, BookOpen } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="brand">
        <BookOpen size={28} className="text-primary" />
        <span>ElectionAssist</span>
      </div>
      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/chat" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <MessageSquare size={20} />
          <span>Interactive Chat</span>
        </NavLink>
        <NavLink to="/process" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <HelpCircle size={20} />
          <span>Election Process</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;

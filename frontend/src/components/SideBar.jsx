import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Bed,
  Cross,
  Stethoscope,
  Pill,
  Scissors,
  Tablets,
} from "lucide-react";

import "../styles/Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-mark">
          <Cross />
        </div>

        <div className="sidebar-logo-text">
          <strong>RSU. Tumpaan Medical Center</strong>
          <span><i>Live for a better life</i></span>
        </div>
      </div>

      <nav className="sidebar-menu">
        <span className="sidebar-menu-label">Dashboard</span>

        <NavLink to="/">
          <LayoutDashboard />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/bed">
          <Bed />
          <span>Bed</span>
        </NavLink>
        <NavLink to="/poli">
          <Stethoscope />
          <span>PoliKlinik</span>
        </NavLink>
        <NavLink to="/farmasi">
          <Pill />
          <span>Farmasi</span>
        </NavLink>
        <NavLink to="/farmasi/obat">
          <Tablets />
          <span>Farmasi Obat</span>
        </NavLink>
        <NavLink to="/Bedah">
          <Scissors />
          <span>Bedah</span>
        </NavLink>
        
      </nav>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        <span>Sistem aktif</span>
      </div>
    </aside>
  );
}

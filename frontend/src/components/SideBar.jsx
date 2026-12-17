import { useEffect, useLayoutEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Bed,
  ChevronsLeft,
  Cross,
  LayoutDashboard,
  Pill,
  Scissors,
  Stethoscope,
  Tablets,
} from "lucide-react";

import "../styles/Sidebar.css";

const STORAGE_KEY = "sidebar-collapsed";

/**
 * Daftar menu. Untuk menambah menu cukup tambahkan satu objek di sini.
 * `end: true` → link hanya aktif jika path cocok persis
 * (mencegah "/" atau "/farmasi" ikut aktif di halaman turunan).
 */
const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/bed", label: "Bed", icon: Bed },
  { to: "/poli", label: "Poliklinik", icon: Stethoscope },
  { to: "/bedah", label: "Bedah", icon: Scissors },
  { to: "/farmasi", label: "Farmasi", icon: Pill, end: true },
  { to: "/farmasi/obat", label: "Farmasi Obat", icon: Tablets },
  { to: "/antrian/farmasi", label: "Antrian Farmasi", icon: Tablets },
];

/** Pilihan terakhir pengguna; jika belum ada, default ciut di layar ≤ 1024px. */
function getInitialCollapsed() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return saved === "true";
  } catch {
    /* storage tidak tersedia (mode privat, dsb.) */
  }
  return window.matchMedia("(max-width: 1024px)").matches;
}

/**
 * @param {{ theme?: "teal" | "dark" | "light" }} props
 *   teal  → teal modern (default)
 *   dark  → navy
 *   light → abu-abu terang
 */
export default function Sidebar({ theme = "teal" }) {
  const [collapsed, setCollapsed] = useState(getInitialCollapsed);
  const { pathname } = useLocation();

  // Tandai <html> agar layout utama (margin konten) ikut menyesuaikan
  // tanpa perlu props/context tambahan. Layout effect → tanpa kedipan.
  useLayoutEffect(() => {
    document.documentElement.dataset.sidebar = collapsed ? "collapsed" : "expanded";

    try {
      localStorage.setItem(STORAGE_KEY, String(collapsed));
    } catch {
      /* abaikan */
    }
  }, [collapsed]);

  useLayoutEffect(() => {
    return () => {
      delete document.documentElement.dataset.sidebar;
    };
  }, []);

  // Di mobile: geser bar agar menu aktif terlihat
  useEffect(() => {
    document
      .querySelector('.sidebar__link[aria-current="page"]')
      ?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [pathname]);

  const toggleLabel = collapsed ? "Perluas sidebar" : "Ciutkan sidebar";

  return (
    <aside className="sidebar" data-theme={theme} data-collapsed={collapsed}>
      <div className="sidebar__brand">
        <Cross className="sidebar__brand-mark" aria-hidden="true" />

        <div className="sidebar__brand-text">
          <strong>RSU. Tumpaan Medical Center</strong>
        </div>

        <button
          type="button"
          className="sidebar__toggle"
          onClick={() => setCollapsed((value) => !value)}
          aria-expanded={!collapsed}
          aria-controls="sidebar-nav"
          aria-label={toggleLabel}
          title={toggleLabel}
        >
          <ChevronsLeft aria-hidden="true" />
        </button>
      </div>

      <nav className="sidebar__nav" id="sidebar-nav" aria-label="Navigasi utama">
        <ul className="sidebar__list">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              {/* NavLink otomatis memasang aria-current="page" pada link aktif */}
              <NavLink
                className="sidebar__link"
                to={to}
                end={end}
                title={collapsed ? label : undefined}
              >
                <Icon className="sidebar__icon" aria-hidden="true" />
                <span className="sidebar__label">{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__status" role="status">
        <span className="sidebar__status-dot" aria-hidden="true" />
        <span className="sidebar__status-text">Sistem aktif</span>
      </div>
    </aside>
  );
}
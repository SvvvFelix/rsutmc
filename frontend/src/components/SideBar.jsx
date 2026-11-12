import { useId, useLayoutEffect, useState } from "react";
import { NavLink } from "react-router-dom";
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
 * Struktur menu. Untuk menambah menu cukup tambahkan objek di sini.
 * `end: true` → link hanya aktif jika path cocok persis
 * (mencegah "/" atau "/farmasi" ikut aktif di halaman turunan).
 */
const NAV_GROUPS = [
  {
    id: "ringkasan",
    label: "Ringkasan",
    items: [{ to: "/", label: "Dashboard", icon: LayoutDashboard, end: true }],
  },
  {
    id: "pelayanan",
    label: "Pelayanan",
    items: [
      { to: "/bed", label: "Bed", icon: Bed },
      { to: "/poli", label: "Poliklinik", icon: Stethoscope },
      { to: "/bedah", label: "Bedah", icon: Scissors },
    ],
  },
  {
    id: "farmasi",
    label: "Farmasi",
    items: [
      { to: "/farmasi", label: "Farmasi", icon: Pill, end: true },
      { to: "/farmasi/obat", label: "Farmasi Obat", icon: Tablets },
    ],
  },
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

function NavGroup({ label, items, collapsed }) {
  const titleId = useId();

  return (
    <div className="sidebar__group" style={{ "--count": items.length }}>
      {/* Hanya untuk screen reader; pemisah visual dibuat lewat garis CSS */}
      <p className="sidebar__group-title" id={titleId}>
        {label}
      </p>

      <ul className="sidebar__list" aria-labelledby={titleId}>
        {items.map(({ to, label: itemLabel, icon: Icon, end }) => (
          <li key={to}>
            {/* NavLink otomatis memasang aria-current="page" pada link aktif */}
            <NavLink
              className="sidebar__link"
              to={to}
              end={end}
              title={collapsed ? itemLabel : undefined}
            >
              <Icon className="sidebar__icon" aria-hidden="true" />
              <span className="sidebar__label">{itemLabel}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * @param {{ theme?: "teal" | "dark" | "light" }} props
 *   teal  → teal modern (default)
 *   dark  → navy
 *   light → abu-abu terang
 */
export default function Sidebar({ theme = "teal" }) {
  const [collapsed, setCollapsed] = useState(getInitialCollapsed);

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
        {NAV_GROUPS.map(({ id, label, items }) => (
          <NavGroup key={id} label={label} items={items} collapsed={collapsed} />
        ))}
      </nav>

      <div className="sidebar__status" role="status">
        <span className="sidebar__status-dot" aria-hidden="true" />
        <span className="sidebar__status-text">Sistem aktif</span>
      </div>
    </aside>
  );
}
import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Bed, CalendarClock, RefreshCw, Sparkles, Wrench } from "lucide-react";

import axiosInstance from "../utils/axiosInstance";
import "../styles/Kamar.css";

/* =========================================================
 * CONSTANTS
 * ========================================================= */

const REFRESH_INTERVAL_MS = 30_000;
const KELAS_ORDER = ["Kelas 1", "Kelas 2", "Kelas 3", "Kelas VIP"];

// Occupancy thresholds used to color-code each room card.
const OCCUPANCY_WARNING_RATIO = 0.3; // <= 30% tersedia -> warning

// One accent per kelas so the ward groups are scannable at a glance.
// Unmapped / custom kelas names fall back to "slate".
const KELAS_ACCENT = {
  "Kelas 1": "blue",
  "Kelas 2": "teal",
  "Kelas 3": "amber",
  "Kelas VIP": "violet",
};

// Above this bed count a ward's bed-map switches from individual dots
// to a compact ratio + bar, so one huge ward doesn't dominate the grid.
const BED_DOT_DISPLAY_LIMIT = 28;

// Gauge geometry (SVG circle, radius in viewBox units).
const GAUGE_RADIUS = 46;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;

// Default untuk `status_kamar` bila backend tidak mengirimnya.
const EMPTY_STATUS_KAMAR = {
  kamar_dibersihkan: 0,
  kamar_dibooking: 0,
  kamar_diperbaiki: 0,
  message: [],
};

// Konfigurasi kartu status kamar (urutan sama dengan `message[]` dari backend).
const STATUS_ITEMS = [
  { key: "kamar_dibersihkan", label: "Dibersihkan", icon: Sparkles, tone: "teal" },
  { key: "kamar_dibooking", label: "Dibooking", icon: CalendarClock, tone: "blue" },
  { key: "kamar_diperbaiki", label: "Diperbaiki", icon: Wrench, tone: "amber" },
];

/* =========================================================
 * HELPERS
 * ========================================================= */

function getAlertSeverity(message) {
  return message?.toLowerCase().includes("penuh") ? "critical" : "warning";
}

function getOccupancyStatus(tersedia, total) {
  if (!total) return "normal";

  const ratio = tersedia / total;

  if (ratio === 0) return "critical";
  if (ratio <= OCCUPANCY_WARNING_RATIO) return "warning";

  return "normal";
}

function getKelasAccent(kelas) {
  return KELAS_ACCENT[kelas] ?? "slate";
}

/* =========================================================
 * SUBCOMPONENTS
 * ========================================================= */

function OccupancyGauge({ percent }) {
  const clamped = Math.min(100, Math.max(0, percent));
  const offset = GAUGE_CIRCUMFERENCE * (1 - clamped / 100);
  const status = clamped >= 90 ? "critical" : clamped >= 70 ? "warning" : "normal";

  return (
    <div className={`kamar-gauge kamar-gauge-${status}`}>
      <svg viewBox="0 0 120 120" className="kamar-gauge-svg">
        <circle className="kamar-gauge-track" cx="60" cy="60" r={GAUGE_RADIUS} />
        <circle
          className="kamar-gauge-value"
          cx="60"
          cy="60"
          r={GAUGE_RADIUS}
          strokeDasharray={GAUGE_CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
      </svg>

      <div className="kamar-gauge-label">
        <strong>{clamped}%</strong>
        <span>Okupansi</span>
      </div>
    </div>
  );
}

/**
 * Renders each bed in a ward as an individual dot — filled/muted for
 * occupied, outlined and glowing teal for available — so the shape a
 * ward is in reads instantly, the way a real bed board would.
 * Falls back to a compact ratio for very large wards.
 */
function BedMap({ total, tersedia }) {
  if (total > BED_DOT_DISPLAY_LIMIT) {
    const persen = total > 0 ? Math.round(((total - tersedia) / total) * 100) : 0;

    return (
      <div className="kamar-bed-fallback">
        <div className="kamar-bed-fallback-track">
          <div className="kamar-bed-fallback-fill" style={{ width: `${persen}%` }} />
        </div>
      </div>
    );
  }

  const beds = Array.from({ length: total }, (_, index) => index < total - tersedia);

  return (
    <div className="kamar-bed-map" role="img" aria-label={`${tersedia} dari ${total} tempat tidur tersedia`}>
      {beds.map((isOccupied, index) => (
        <span key={index} className={`kamar-bed-dot ${isOccupied ? "is-occupied" : "is-available"}`} />
      ))}
    </div>
  );
}

/**
 * Ringkasan status operasional kamar (dibersihkan / dibooking / diperbaiki).
 * Kartu menyala (is-active) hanya bila jumlahnya > 0; teks penjelas
 * diambil dari `status_kamar.message[]` sesuai urutan item.
 */
function StatusKamar({ status }) {
  return (
    <div className="kamar-status-grid">
      {STATUS_ITEMS.map(({ key, label, icon: Icon, tone }, index) => {
        const value = Number(status[key]) || 0;
        const note = status.message?.[index];

        return (
          <div
            key={key}
            className={`kamar-status-card tone-${tone} ${value > 0 ? "is-active" : ""}`}
          >
            <div className="kamar-status-icon">
              <Icon size={16} />
            </div>

            <div className="kamar-status-body">
              <span className="kamar-status-label">{label}</span>
              {note && <p className="kamar-status-note">{note}</p>}
            </div>

            <strong className="kamar-status-value">{value}</strong>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
 * COMPONENT
 * ========================================================= */

export default function Kamar() {
  const [kamar, setKamar] = useState([]);
  const [alert, setAlert] = useState([]);
  const [statusKamar, setStatusKamar] = useState(EMPTY_STATUS_KAMAR);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(true);
  const [fetching, setFetching] = useState(false);

  /* ---------- data fetching ---------- */

  const fetchKamar = useCallback(async () => {
    if (fetching) return;

    setFetching(true);

    try {
      const response = await axiosInstance.get("api/kamar");

      if (!response.data?.success) {
        throw new Error("Response backend tidak valid");
      }

      const payload = response.data.data;
      const ketersediaan = payload?.ketersediaan_kamar;

      setKamar(ketersediaan?.kamar_tersedia ?? []);
      setAlert(ketersediaan?.alert ?? []);
      setStatusKamar({ ...EMPTY_STATUS_KAMAR, ...(payload?.status_kamar ?? {}) });
      setConnected(true);
      setError("");
    } catch (err) {
      console.error("Kamar Error:", err);

      setConnected(false);
      setError(!navigator.onLine ? "Internet terputus" : "Koneksi ke server terputus");
    } finally {
      setLoading(false);
      setFetching(false);
    }
  }, [fetching]);

  useEffect(() => {
    const handleOnline = () => {
      setConnected(true);
      setError("");
      fetchKamar();
    };

    const handleOffline = () => {
      setConnected(false);
      setError("Internet terputus");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchKamar();

    const interval = setInterval(fetchKamar, REFRESH_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [fetchKamar]);

  /* ---------- derived data ---------- */

  const summary = useMemo(() => {
    return kamar.reduce(
      (acc, row) => {
        acc.total += Number(row.total_kamar) || 0;
        acc.tersedia += Number(row.kamar_tersedia) || 0;
        acc.terisi += Number(row.kamar_terisi) || 0;
        return acc;
      },
      { total: 0, tersedia: 0, terisi: 0 }
    );
  }, [kamar]);

  const okupansi = summary.total > 0 ? Math.round((summary.terisi / summary.total) * 100) : 0;

  const groupedByKelas = useMemo(() => {
    const groups = {};

    kamar.forEach((row) => {
      if (!groups[row.kelas]) groups[row.kelas] = [];
      groups[row.kelas].push(row);
    });

    const orderedKeys = [
      ...KELAS_ORDER.filter((kelas) => groups[kelas]),
      ...Object.keys(groups).filter((kelas) => !KELAS_ORDER.includes(kelas)),
    ];

    return orderedKeys.map((kelas) => ({ kelas, rows: groups[kelas] }));
  }, [kamar]);

  /* ---------- loading skeleton ---------- */

  if (loading && kamar.length === 0) {
    return (
      <section className="dashboard-section kamar-section">
        <div className="kamar-heading">
          <div>
            <span className="kamar-eyebrow">Rawat Inap</span>
            <h2 className="kamar-title">Ketersediaan Tempat Tidur</h2>
            <p className="kamar-description">Memuat data kamar dan tempat tidur...</p>
          </div>
        </div>

        <div className="kamar-hero kamar-hero-skeleton">
          <div className="kamar-skeleton-icon kamar-gauge-skeleton" />
          <div className="kamar-hero-stats">
            {[0, 1, 2].map((item) => (
              <div key={item} className="kamar-hero-stat">
                <div className="kamar-skeleton-label" />
                <div className="kamar-skeleton-value" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ---------- main render ---------- */

  return (
    <section className="dashboard-section kamar-section">
      {!connected && (
        <div className="kamar-connection-error">
          <span className="kamar-connection-dot" />
          <span>{error}</span>
        </div>
      )}

      {/* ===== HEADER ===== */}
      <div className="kamar-heading">
        <div>
          <span className="kamar-eyebrow">Rawat Inap</span>
          <h2 className="kamar-title">Ketersediaan Tempat Tidur</h2>
          <p className="kamar-description">
            Kapasitas kamar per kelas dan bangsal, diperbarui otomatis setiap 30 detik
          </p>
        </div>

        <div className="kamar-heading-actions">
          <div className="kamar-count-badge">
            <Bed size={14} />
            <span>{kamar.length} Bangsal</span>
          </div>

          <button
            type="button"
            className={`kamar-refresh ${fetching ? "is-loading" : ""}`}
            onClick={fetchKamar}
            disabled={fetching}
            aria-label="Refresh kamar"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* ===== OCCUPANCY HERO ===== */}
      <div className="kamar-hero">
        <OccupancyGauge percent={okupansi} />

        <div className="kamar-hero-stats">
          <div className="kamar-hero-stat">
            <span className="kamar-hero-stat-label">Total Kamar</span>
            <strong className="kamar-hero-stat-value">{summary.total}</strong>
          </div>

          <div className="kamar-hero-stat is-success">
            <span className="kamar-hero-stat-label">Tersedia</span>
            <strong className="kamar-hero-stat-value">{summary.tersedia}</strong>
          </div>

          <div className="kamar-hero-stat is-muted">
            <span className="kamar-hero-stat-label">Terisi</span>
            <strong className="kamar-hero-stat-value">{summary.terisi}</strong>
          </div>
        </div>
      </div>

      {/* ===== STATUS KAMAR (dibersihkan / dibooking / diperbaiki) ===== */}
      <StatusKamar status={statusKamar} />

      {/* ===== ALERTS ===== */}
      {alert.length > 0 && (
        <div className="kamar-alert-list">
          {alert.map((item, index) => {
            const severity = getAlertSeverity(item.message);

            return (
              <div
                key={`${item.kd_bangsal}-${index}`}
                className={`kamar-alert ${severity === "critical" ? "is-critical" : "is-warning"}`}
                role="alert"
              >
                <div className="kamar-alert-icon">
                  <AlertTriangle size={17} />
                </div>

                <div className="kamar-alert-content">
                  <span>
                    {severity === "critical" ? "KAMAR PENUH" : "KAMAR TERBATAS"}
                    {item.kelas ? ` · ${item.kelas}` : ""}
                  </span>
                  <p>{item.message}</p>
                </div>

                <div className="kamar-alert-indicator" />
              </div>
            );
          })}
        </div>
      )}

      {/* ===== WARDS GROUPED BY KELAS ===== */}
      {groupedByKelas.map(({ kelas, rows }) => {
        const accent = getKelasAccent(kelas);

        return (
          <div className={`kamar-group kamar-group-${accent}`} key={kelas}>
            <div className="kamar-group-header">
              <span className="kamar-group-swatch" />
              <span className="kamar-group-title">{kelas}</span>
              <span className="kamar-group-count">{rows.length} Bangsal</span>
            </div>

            <div className="kamar-detail-grid">
              {rows.map((row) => {
                const status = getOccupancyStatus(row.kamar_tersedia, row.total_kamar);

                return (
                  <div className={`kamar-card kamar-card-${status}`} key={row.kd_bangsal}>
                    <div className="kamar-card-header">
                      <span className="kamar-card-name">{row.kd_bangsal}</span>

                      <span className={`kamar-status-chip is-${status}`}>
                        {row.kamar_tersedia}/{row.total_kamar}
                      </span>
                    </div>

                    <BedMap total={row.total_kamar} tersedia={row.kamar_tersedia} />

                    <div className="kamar-card-footer">
                      <span>
                        <span className="kamar-legend-dot is-occupied" /> {row.kamar_terisi} terisi
                      </span>
                      <span>
                        <span className="kamar-legend-dot is-available" /> {row.kamar_tersedia} kosong
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
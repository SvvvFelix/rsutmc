import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, CalendarClock, RefreshCw, Sparkles, Wrench } from "lucide-react";

import axiosInstance from "../utils/axiosInstance";
import "../styles/Kamar.css";

/* =========================================================
 * CONSTANTS
 * ========================================================= */

const REFRESH_INTERVAL_MS = 30_000;
const KELAS_ORDER = ["Kelas 1", "Kelas 2", "Kelas 3", "Kelas VIP"];

// Rasio kamar kosong (<=) yang dianggap "Terbatas".
const OCCUPANCY_WARNING_RATIO = 0.3;

// Warna aksen per kelas. Kelas lain otomatis "slate".
const KELAS_ACCENT = {
  "Kelas 1": "blue",
  "Kelas 2": "teal",
  "Kelas 3": "amber",
  "Kelas VIP": "violet",
};

// Default untuk `status_kamar` bila backend tidak mengirimnya.
const EMPTY_STATUS_KAMAR = {
  kamar_dibersihkan: 0,
  kamar_dibooking: 0,
  kamar_diperbaiki: 0,
  message: [],
};

// Urutan sama dengan `message[]` dari backend.
const STATUS_ITEMS = [
  { key: "kamar_dibersihkan", label: "Dibersihkan", icon: Sparkles, tone: "teal" },
  { key: "kamar_dibooking", label: "Dibooking", icon: CalendarClock, tone: "blue" },
  { key: "kamar_diperbaiki", label: "Diperbaiki", icon: Wrench, tone: "amber" },
];

const WARD_STATUS_LABEL = {
  normal: "Tersedia",
  warning: "Terbatas",
  critical: "Penuh",
};

/* =========================================================
 * HELPERS
 * ========================================================= */

function getAlertSeverity(message) {
  return message?.toLowerCase().includes("penuh") ? "critical" : "warning";
}

function getWardStatus(tersedia, total) {
  if (!total) return "normal";

  const ratio = tersedia / total;

  if (ratio === 0) return "critical";
  if (ratio <= OCCUPANCY_WARNING_RATIO) return "warning";

  return "normal";
}

function getTotalStatus(percent) {
  if (percent >= 90) return "critical";
  if (percent >= 70) return "warning";
  return "normal";
}

function getKelasAccent(kelas) {
  return KELAS_ACCENT[kelas] ?? "slate";
}

function toPercent(part, total) {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

function formatSyncTime(date) {
  if (!date) return "-";

  return (
    date.toLocaleString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }) + " WITA"
  );
}

/* =========================================================
 * SUBCOMPONENTS
 * ========================================================= */

/** Top bar halaman: judul, status koneksi, sinkronisasi, tombol muat ulang. */
function Topbar({ subtitle, connected, lastUpdate, fetching, onRefresh }) {
  return (
    <header className="kamar-topbar">
      <div>
        <h1>RSU. Tumpaan Medical Center</h1>
        <p className="kamar-topbar-sub">{subtitle}</p>
      </div>

      <div className="kamar-topbar-sync">
        <span className={`kamar-topbar-live ${connected ? "is-on" : "is-off"}`}>
          {connected ? "Terhubung" : "Terputus"}
        </span>

        <div className="kamar-topbar-time">
          <span>Sinkronisasi terakhir</span>
          <strong>{formatSyncTime(lastUpdate)}</strong>
        </div>

        <button
          type="button"
          className={`kamar-topbar-refresh ${fetching ? "is-loading" : ""}`}
          onClick={onRefresh}
          disabled={fetching}
          aria-label="Muat ulang data kamar"
        >
          <RefreshCw size={15} />
        </button>
      </div>
    </header>
  );
}

/** Ringkasan seluruh rumah sakit: satu angka utama + satu bar + rincian. */
function Overview({ summary, okupansi }) {
  const status = getTotalStatus(okupansi);

  return (
    <div className="kamar-overview">
      <div className="kamar-overview-main">
        <span className="kamar-overview-label">Kamar kosong saat ini</span>

        <div className="kamar-overview-figure">
          <strong>{summary.tersedia}</strong>
          <span>dari {summary.total} kamar</span>
        </div>

        <div
          className={`kamar-meter is-${status}`}
          role="img"
          aria-label={`Okupansi ${okupansi} persen`}
        >
          <div className="kamar-meter-fill" style={{ width: `${okupansi}%` }} />
        </div>

        <span className="kamar-overview-caption">Okupansi {okupansi}%</span>
      </div>

      <dl className="kamar-overview-facts">
        <div>
          <dt>Total kamar</dt>
          <dd>{summary.total}</dd>
        </div>
        <div>
          <dt>Terisi</dt>
          <dd>{summary.terisi}</dd>
        </div>
        <div className="is-available">
          <dt>Kosong</dt>
          <dd>{summary.tersedia}</dd>
        </div>
      </dl>
    </div>
  );
}

/**
 * Status operasional kamar (dibersihkan / dibooking / diperbaiki).
 * Baris menyala hanya bila jumlahnya > 0; catatan dari `status_kamar.message[]`.
 */
function StatusKamar({ status }) {
  return (
    <div className="kamar-ops">
      <h3 className="kamar-ops-title">Kamar belum siap pakai</h3>

      <ul className="kamar-ops-list">
        {STATUS_ITEMS.map(({ key, label, icon: Icon, tone }, index) => {
          const value = Number(status[key]) || 0;
          const note = status.message?.[index];

          return (
            <li key={key} className={`kamar-ops-item tone-${tone} ${value > 0 ? "is-active" : ""}`}>
              <Icon size={16} aria-hidden="true" />

              <div className="kamar-ops-text">
                <span>{label}</span>
                {note && <p>{note}</p>}
              </div>

              <strong>{value}</strong>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function WardTable({ kelas, rows }) {
  const accent = getKelasAccent(kelas);

  const totals = rows.reduce(
    (acc, row) => {
      acc.total += Number(row.total_kamar) || 0;
      acc.tersedia += Number(row.kamar_tersedia) || 0;
      return acc;
    },
    { total: 0, tersedia: 0 }
  );

  return (
    <section className={`kamar-group kamar-group-${accent}`} aria-label={kelas}>
      <header className="kamar-group-header">
        <h3 className="kamar-group-title">{kelas}</h3>
        <p className="kamar-group-summary">
          <strong>{totals.tersedia}</strong> kosong dari {totals.total} kamar · {rows.length} bangsal
        </p>
      </header>

      <div className="kamar-table-wrap">
        <table className="kamar-table">
          <thead>
            <tr>
              <th scope="col">Bangsal</th>
              <th scope="col" className="col-bar">Okupansi</th>
              <th scope="col" className="col-num col-terisi">Terisi</th>
              <th scope="col" className="col-num">Kosong</th>
              <th scope="col" className="col-status">Status</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => {
              const total = Number(row.total_kamar) || 0;
              const tersedia = Number(row.kamar_tersedia) || 0;
              const terisi = Number(row.kamar_terisi) || 0;
              const status = getWardStatus(tersedia, total);
              const percent = toPercent(terisi, total);

              return (
                <tr key={row.kd_bangsal} className={`is-${status}`}>
                  <th scope="row" className="kamar-ward-name">{row.kd_bangsal}</th>

                  <td className="col-bar">
                    <div className="kamar-bar">
                      <div className="kamar-bar-track" role="img" aria-label={`Terisi ${percent} persen`}>
                        <div className="kamar-bar-fill" style={{ width: `${percent}%` }} />
                      </div>
                      <span>{percent}%</span>
                    </div>
                  </td>

                  <td className="col-num col-terisi">{terisi}</td>

                  <td className="col-num kamar-free">
                    {tersedia}
                    <small>/{total}</small>
                  </td>

                  <td className="col-status">
                    <span className={`kamar-pill is-${status}`}>{WARD_STATUS_LABEL[status]}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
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
  const [lastUpdated, setLastUpdated] = useState(null);

  // Ref dipakai sebagai penjaga agar fetchKamar stabil dan interval tidak ter-reset.
  const fetchingRef = useRef(false);

  /* ---------- data fetching ---------- */

  const fetchKamar = useCallback(async () => {
    if (fetchingRef.current) return;

    fetchingRef.current = true;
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
      setLastUpdated(new Date());
      setConnected(true);
      setError("");
    } catch (err) {
      console.error("Kamar Error:", err);

      setConnected(false);
      setError(!navigator.onLine ? "Internet terputus" : "Koneksi ke server terputus");
    } finally {
      fetchingRef.current = false;
      setLoading(false);
      setFetching(false);
    }
  }, []);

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

  const okupansi = toPercent(summary.terisi, summary.total);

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
      <section className="dashboard-section kamar-section" aria-busy="true">
        <Topbar
          subtitle="Memuat data kamar..."
          connected={connected}
          lastUpdate={lastUpdated}
          fetching={fetching}
          onRefresh={fetchKamar}
        />

        <div className="kamar-skeleton kamar-skeleton-overview" />
        <div className="kamar-skeleton kamar-skeleton-table" />
      </section>
    );
  }

  /* ---------- main render ---------- */

  return (
    <section className="dashboard-section kamar-section">
      {/* ===== TOP BAR ===== */}
      <Topbar
        subtitle={`Rawat inap · ${kamar.length} bangsal · diperbarui otomatis tiap 30 detik`}
        connected={connected}
        lastUpdate={lastUpdated}
        fetching={fetching}
        onRefresh={fetchKamar}
      />

      {!connected && (
        <div className="kamar-connection-error" role="status">
          <span className="kamar-connection-dot" />
          <span>{error}. Data yang tampil adalah data terakhir yang berhasil dimuat.</span>
        </div>
      )}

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
                <AlertTriangle size={16} aria-hidden="true" />

                <p>
                  <strong>
                    {severity === "critical" ? "Kamar penuh" : "Kamar terbatas"}
                    {item.kelas ? ` (${item.kelas})` : ""}
                  </strong>
                  {item.message}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* ===== RINGKASAN + STATUS ===== */}
      <div className="kamar-top">
        <Overview summary={summary} okupansi={okupansi} />
        <StatusKamar status={statusKamar} />
      </div>

      {/* ===== BANGSAL PER KELAS ===== */}
      {groupedByKelas.map(({ kelas, rows }) => (
        <WardTable key={kelas} kelas={kelas} rows={rows} />
      ))}
    </section>
  );
}
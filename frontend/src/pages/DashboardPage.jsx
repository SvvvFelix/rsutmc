import { useCallback, useEffect, useMemo, useState } from "react";

import axiosInstance from "../utils/axiosInstance";

import PasienCard from "../components/PasienCard";
import PendapatanHarianCard from "../components/PendapatanHarianCard";
import Chart from "../components/Chart";

import {
  Users,
  UserRoundCheck,
  UserRoundPlus,
  Activity,
  Bed,
  HeartPulse,
  FlaskConical,
  Microscope,
  Stethoscope,
  Siren,
  Baby,
  Scissors,
  Brain,
  HeartCrack,
  Heart,
  Smile,
  Eye,
  User,
  Bug,
  Volume2,
  Bone,
  Droplets,
  Shield,
  Ribbon,
  ClipboardList,
  AlertTriangle,
  Clock,
  CheckCircle2,
} from "lucide-react";

import "../styles/DashboardPageStyle.css";

/* =========================================================
 * CONSTANTS
 * ========================================================= */

const REFRESH_INTERVAL_MS = 30_000;

/**
 * Static poliklinik configuration.
 * Moved OUTSIDE the component so it is built once, not re-created
 * on every render.
 *
 * `key`   = nama objek di payload API (contoh: "poli_Penyakit_Dalam")
 * `field` = sufiks field total di dalam objek tersebut
 *           (contoh: "penyakit_dalam" -> total_penyakit_dalam)
 */
const POLI_CONFIG = [
  { key: "poli_Penyakit_Dalam", title: "Penyakit Dalam", icon: Stethoscope, field: "penyakit_dalam" },
  { key: "poli_Anak", title: "Pediatri / Anak", icon: Baby, field: "pediatri_anak" },
  { key: "poli_Bedah", title: "Bedah", icon: Scissors, field: "bedah" },
  { key: "poli_Kandungan_Kebidanan", title: "Kandungan & Kebidanan", icon: HeartPulse, field: "kandungan_kebidanan" },
  { key: "poli_Neurologi_Saraf", title: "Neurologi / Saraf", icon: Brain, field: "neurologi_saraf" },
  { key: "poli_Jantung_Pembuluh_Darah", title: "Jantung & Pembuluh Darah", icon: HeartCrack, field: "jantung_pembuluh_darah" },
  { key: "poli_Rehabilitasi_Medik", title: "Rehabilitasi Medik", icon: User, field: "rehabilitasi_medik" },
  { key: "poli_Kulit_Kelamin", title: "Kulit & Kelamin", icon: Bug, field: "kulit_kelamin" },
  { key: "poli_Tht_Kl", title: "THT - KL", icon: Volume2, field: "tht_kl" },
  { key: "poli_Mata", title: "Mata", icon: Eye, field: "mata" },
  { key: "poli_Geriatri", title: "Geriatri", icon: Heart, field: "geriatri" },
  { key: "poli_Orthopedi", title: "Orthopedi", icon: Bone, field: "orthopedi" },
  { key: "poli_Urologi", title: "Urologi", icon: Droplets, field: "urologi" },
  { key: "poli_Gigi_Mulut", title: "Gigi & Mulut", icon: Smile, field: "gigi_mulut" },
  { key: "poli_Tb_Dots", title: "TB-DOTS", icon: Shield, field: "tb_dots" },
  { key: "poli_VCT", title: "VCT", icon: Ribbon, field: "vct" },
  { key: "poli_Umum_Mcu", title: "Umum / MCU", icon: ClipboardList, field: "umum_mcu" },
];

/* =========================================================
 * HELPERS
 * ========================================================= */

/** Mengambil total kunjungan satu poli dari payload dashboard. */
function getPoliTotal(dashboard, { key, field }) {
  return dashboard?.[key]?.[`total_${field}`] ?? 0;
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
 * COMPONENT
 * ========================================================= */

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [poliSort, setPoliSort] = useState("terbanyak"); // "terbanyak" | "asli"

  /* ---------- data fetching ---------- */

  const fetchDashboard = useCallback(async () => {
    if (fetching) return;

    setFetching(true);

    try {
      const response = await axiosInstance.get("/api/data-harian");

      if (!response.data?.success) {
        throw new Error("Response backend tidak valid");
      }

      setDashboard(response.data.data);
      setConnected(true);
      setError("");
      setLastUpdate(new Date());
    } catch (err) {
      console.error("Dashboard Error:", err);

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
      fetchDashboard();
    };

    const handleOffline = () => {
      setConnected(false);
      setError("Internet terputus");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchDashboard();

    const interval = setInterval(fetchDashboard, REFRESH_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [fetchDashboard]);

  /* ---------- derived data ---------- */

  const alertMessages = dashboard?.alertAntrianPasien?.alertMessage ?? [];

  // Only recomputed when the payload actually changes, not on every render.
  const poliRows = useMemo(
    () =>
      POLI_CONFIG.map((config) => ({
        ...config,
        total: getPoliTotal(dashboard, config),
      })),
    [dashboard]
  );

  // Bar dibandingkan dengan poli tersibuk.
  const poliMax = useMemo(
    () => Math.max(0, ...poliRows.map((p) => p.total)),
    [poliRows]
  );

  const poliGrandTotal = useMemo(
    () => poliRows.reduce((sum, p) => sum + p.total, 0),
    [poliRows]
  );

  const poliActiveCount = useMemo(
    () => poliRows.filter((p) => p.total > 0).length,
    [poliRows]
  );

  // Array.sort stabil: total yang sama tetap mengikuti urutan POLI_CONFIG.
  const poliSorted = useMemo(
    () =>
      poliSort === "terbanyak"
        ? [...poliRows].sort((a, b) => b.total - a.total)
        : poliRows,
    [poliRows, poliSort]
  );

  /* ---------- loading skeleton ---------- */

  if (loading && !dashboard) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-subtitle" />
        </div>

        <div className="dashboard-grid">
          {[...Array(10)].map((_, index) => (
            <div key={index} className="card-skeleton">
              <div className="skeleton skeleton-icon" />
              <div className="skeleton-content">
                <div className="skeleton skeleton-text" />
                <div className="skeleton skeleton-number" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ---------- main render ---------- */

  return (
    <div className="dashboard-page">
      {/* ===== CONNECTION STATUS ===== */}
      {!connected && (
        <div className="connection-error">
          <span className="dot" />
          {error}
        </div>
      )}

      <div className="system-banner">
        <div className="system-banner-content">
          <div className="pulse-indicator">
            <span className="ring" />
            <span className="core" />
          </div>

          <div>
            <h3>Sistem Monitoring Rumah Sakit</h3>
            <p>Data operasional diperbarui otomatis setiap 30 detik</p>
          </div>
        </div>

        <div className="sync-info">
          <span style={{ color: "#ffff", fontSize: "15px" }}>Sinkronisasi Terakhir</span>
          <strong>{formatSyncTime(lastUpdate)}</strong>
        </div>
      </div>

      {/* ===== PAGE TITLE ===== */}
      <div className="dashboard-header">
        <span className="eyebrow">Hospital Analytics</span>
        <h1>RSU. Tumpaan Medical Center</h1>
      </div>

      {/* ===== QUEUE ALERTS ===== */}
      {alertMessages.length > 0 && (
        <section className="dashboard-section">
          <div className="section-heading-row">
            <div>
              <span className="section-eyebrow">Monitoring</span>
              <h2 className="section-title">Peringatan Antrian</h2>
              <p className="section-description">
                Poli dengan jumlah pasien menunggu yang perlu diperhatikan
              </p>
            </div>

            <span className="alert-count">{alertMessages.length} Peringatan</span>
          </div>

          <div className="alert-antrian-list">
            {alertMessages.map((message, index) => (
              <div className="queue-alert" key={`${message}-${index}`} role="alert">
                <div className="queue-alert-icon">
                  <AlertTriangle size={17} />
                </div>

                <div className="queue-alert-content">
                  <span className="queue-alert-label">ANTRIAN TINGGI</span>
                  <p className="queue-alert-message">{message}</p>
                </div>

                <div className="queue-alert-indicator" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ===== PATIENT SUMMARY ===== */}
      <section className="dashboard-section">
        <h2 className="section-title">Ringkasan Pasien</h2>

        <div className="dashboard-grid-main">
          <PasienCard
            title="Total Pasien"
            value={dashboard?.pasien?.total_pasien ?? 0}
            icon={<Users />}
          />
          <PasienCard
            title="Pasien Lama"
            value={dashboard?.pasien?.total_pasien_lama ?? 0}
            icon={<UserRoundCheck />}
          />
          <PasienCard
            title="Pasien Baru"
            value={dashboard?.pasien?.total_pasien_baru ?? 0}
            icon={<UserRoundPlus />}
          />
          <PasienCard
            title="Sudah Bayar"
            value={dashboard?.pasien?.total_bayar_pasien ?? 0}
            icon={<CheckCircle2 />}
            variant="success"
          />
          <PasienCard
            title="Belum Bayar"
            value={dashboard?.pasien?.total_belum_bayar_pasien ?? 0}
            icon={<Clock />}
            variant="warning"
          />
          <PasienCard
            title="Rawat Jalan"
            value={dashboard?.ringkasan?.total_ralan ?? 0}
            icon={<Activity />}
          />
          <PasienCard
            title="Rawat Inap"
            value={dashboard?.ringkasan?.total_ranap ?? 0}
            icon={<Bed />}
          />
          <PasienCard
            title="IGD"
            value={dashboard?.ringkasan?.total_igd ?? 0}
            icon={<HeartPulse />}
            variant="vital"
          />
          <PasienCard
            title="Gawat Darurat"
            value={dashboard?.ringkasan?.total_gawat_darurat ?? 0}
            icon={<Siren />}
            variant="vital"
          />
        </div>
      </section>

      {/* ===== REVENUE ===== */}
      <section className="dashboard-section">
        <h2 className="section-title">Pendapatan Hari Ini</h2>

        <div className="pendapatan-dashboard-grid section-panel">
          <PendapatanHarianCard />
        </div>
      </section>

      {/* ===== VISIT TREND CHART ===== */}
      <section className="dashboard-section">
        <h2 className="section-title">Tren Kunjungan</h2>

        <div className="chart-panel">
          <Chart />
        </div>
      </section>

      {/* ===== LABORATORY ===== */}
      <section className="dashboard-section">
        <h2 className="section-title">Ringkasan Laboratorium</h2>

        <div className="dashboard-grid-lab">
          <PasienCard
            title="Lab Rawat Jalan"
            value={dashboard?.laboratorium?.total_laboratorium_ralan ?? 0}
            icon={<FlaskConical />}
            variant="lab"
          />
          <PasienCard
            title="Lab Rawat Inap"
            value={dashboard?.laboratorium?.total_laboratorium_ranap ?? 0}
            icon={<FlaskConical />}
            variant="lab"
          />
          <PasienCard
            title="Patologi Klinik"
            value={dashboard?.laboratorium?.total_laboratorium_pk ?? 0}
            icon={<FlaskConical />}
            variant="lab"
          />
          <PasienCard
            title="Patologi Anatomi"
            value={dashboard?.laboratorium?.total_laboratorium_pa ?? 0}
            icon={<Microscope />}
            variant="lab"
          />
          <PasienCard
            title="Mikrobiologi"
            value={dashboard?.laboratorium?.total_laboratorium_mb ?? 0}
            icon={<Microscope />}
            variant="lab"
          />
        </div>
      </section>

      {/* ===== POLIKLINIK ===== */}
      <section className="dashboard-section">
        <div className="section-heading-row">
          <div>
            <h2 className="section-title">Poliklinik</h2>
            <p className="section-description">
              Total kunjungan hari ini di setiap poliklinik.
            </p>
          </div>

          <div className="poli-tools">
            <div className="poli-summary">
              <span>{poliRows.length} Poli</span>
              <span>{poliActiveCount} Aktif</span>
              <span>{poliGrandTotal} Kunjungan</span>
            </div>

            <div className="poli-sort" role="group" aria-label="Urutkan poliklinik">
              <button
                type="button"
                className={poliSort === "terbanyak" ? "is-active" : ""}
                aria-pressed={poliSort === "terbanyak"}
                onClick={() => setPoliSort("terbanyak")}
              >
                Terbanyak
              </button>
              <button
                type="button"
                className={poliSort === "asli" ? "is-active" : ""}
                aria-pressed={poliSort === "asli"}
                onClick={() => setPoliSort("asli")}
              >
                Urutan asli
              </button>
            </div>
          </div>
        </div>

        <ul className="poli-rank">
          {poliSorted.map(({ key, title, icon: Icon, total }) => {
            const pct = poliMax ? Math.max((total / poliMax) * 100, total > 0 ? 3 : 0) : 0;

            return (
              <li key={key} className={`poli-rank-item ${total === 0 ? "is-idle" : ""}`}>
                <span className="poli-icon">
                  <Icon size={16} />
                </span>

                <div className="poli-rank-body">
                  <span className="poli-rank-name" title={title}>
                    {title}
                  </span>
                  <span className="poli-rank-bar" aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </span>
                </div>

                <span className="poli-rank-total">{total}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
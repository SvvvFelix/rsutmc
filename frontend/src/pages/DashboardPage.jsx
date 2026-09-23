import { useCallback, useEffect, useMemo, useState } from "react";

import axiosInstance from "../utils/axiosInstance";

import PasienCard from "../components/PasienCard";
import PendapatanHarianCard from "../components/PendapatanHarianCard";
import Chart from "../components/Chart";
import Kamar from "../components/Kamar";

import {
  Users,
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
const ANTRIAN_ALERT_THRESHOLD = 5;

/**
 * Static poliklinik configuration.
 * Moved OUTSIDE the component so it is built once, not re-created
 * on every render. It only describes *where* to find each poli's
 * numbers inside the API payload — the live numbers are looked up
 * with `getPoliStats()` at render time.
 */
const POLI_CONFIG = [
  { key: "Poli_Penyakit_Dalam", title: "Penyakit Dalam", icon: Stethoscope, field: "penyakit_dalam" },
  // NOTE: API tidak konsisten di sini — field "total" memakai
  // "pediatri_anak", tapi "antrian" & "periksa" memakai "anak".
  { key: "Poli_Anak", title: "Pediatri / Anak", icon: Baby, field: "anak", totalField: "pediatri_anak" },
  { key: "Poli_Bedah", title: "Bedah", icon: Scissors, field: "bedah" },
  { key: "Poli_Kandungan_Kebidanan", title: "Kandungan & Kebidanan", icon: HeartPulse, field: "kandungan_kebidanan" },
  { key: "Poli_Neurologi_Saraf", title: "Neurologi / Saraf", icon: Brain, field: "neurologi_saraf" },
  { key: "Poli_Jantung_Pembuluh_Darah", title: "Jantung & Pembuluh Darah", icon: HeartCrack, field: "jantung_pembuluh_darah" },
  { key: "Poli_Rehabilitas_Medik", title: "Rehabilitasi Medik", icon: User, field: "rehabilitasi_medik" },
  { key: "Poli_Kulit_Kelamin", title: "Kulit & Kelamin", icon: Bug, field: "kulit_kelamin" },
  { key: "Poli_Tht_Kl", title: "THT - KL", icon: Volume2, field: "tht_kl" },
  { key: "Poli_Mata", title: "Mata", icon: Eye, field: "mata" },
  { key: "Poli_Geriatri", title: "Geriatri", icon: Heart, field: "geriatri" },
  { key: "Poli_Orthopedi", title: "Orthopedi", icon: Bone, field: "orthopedi" },
  { key: "Poli_Urologi", title: "Urologi", icon: Droplets, field: "urologi" },
  { key: "Poli_Gigi_Mulut", title: "Gigi & Mulut", icon: Smile, field: "gigi_mulut" },
  { key: "Poli_Tb_Dots", title: "TB-DOTS", icon: Shield, field: "tb_dots" },
  { key: "Poli_VCT", title: "VCT", icon: Ribbon, field: "vct" },
  { key: "Poli_Umum_Mcu", title: "Umum / MCU", icon: ClipboardList, field: "umum_mcu" },
];

/* =========================================================
 * HELPERS
 * ========================================================= */

/**
 * Pulls this poli's three numbers (total / antrian / periksa) out of
 * the dashboard payload for a given POLI_CONFIG entry.
 */
function getPoliStats(dashboard, { key, field, totalField }) {
  const data = dashboard?.[key];

  return {
    total: data?.[`total_${totalField ?? field}`] ?? 0,
    antrian: data?.[`total_antrian_${field}`] ?? 0,
    periksa: data?.[`total_periksa_${field}`] ?? 0,
  };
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
        ...getPoliStats(dashboard, config),
      })),
    [dashboard]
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
            value={dashboard?.Pasien?.total_pasien ?? 0}
            icon={<Users />}
          />
          <PasienCard
            title="Sudah Bayar"
            value={dashboard?.Pasien?.total_bayar_pasien ?? 0}
            icon={<CheckCircle2 />}
            variant="success"
          />
          <PasienCard
            title="Belum Bayar"
            value={dashboard?.Pasien?.total_belum_bayar_pasien ?? 0}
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

      {/* ===== ROOM / BED AVAILABILITY ===== */}
      <section className="dashboard-section">
        <h2 className="section-title">Ketersediaan Kamar</h2>

        <div className="section-panel">
          <Kamar />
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
        <h2 className="section-title">Laboratorium</h2>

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

      {/* ===== POLIKLINIK TABLE ===== */}
      <section className="dashboard-section">
        <div className="section-heading-row">
          <div>
            <h2 className="section-title">Poliklinik</h2>
            <p className="section-description">
              Monitoring kunjungan, pasien menunggu, dan pasien selesai diperiksa.
            </p>
          </div>

          <div className="poli-summary">
            <span>{poliRows.length} Poli</span>
          </div>
        </div>

        <div className="poli-table-wrap">
          <table className="poli-table">
            <thead>
              <tr>
                <th scope="col">Poliklinik</th>
                <th scope="col">Total</th>
                <th scope="col">Menunggu</th>
                <th scope="col">Selesai</th>
              </tr>
            </thead>

            <tbody>
              {poliRows.map(({ key, title, icon: Icon, total, antrian, periksa }) => (
                <tr key={key}>
                  <th scope="row">
                    <span className="poli-name-cell">
                      <span className="poli-icon">
                        <Icon size={16} />
                      </span>
                      <span>{title}</span>
                    </span>
                  </th>

                  <td className="poli-total-cell">{total}</td>

                  <td>
                    <span
                      className={`status-chip ${
                        antrian > ANTRIAN_ALERT_THRESHOLD ? "status-chip-red" : "status-chip-amber"
                      }`}
                    >
                      <Clock size={12} />
                      {antrian}
                    </span>
                  </td>

                  <td>
                    <span className="status-chip status-chip-green">
                      <CheckCircle2 size={12} />
                      {periksa}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
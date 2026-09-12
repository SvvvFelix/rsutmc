import { useCallback, useEffect, useMemo, useState } from "react";

import axiosInstance from "../utils/axiosInstance";

import { Bed, DoorOpen, DoorClosed, AlertTriangle } from "lucide-react";

import "../styles/Kamar.css";

const ORDER_KELAS = ["Kelas 1", "Kelas 2", "Kelas 3", "Kelas VIP"];

function getAlertSeverity(message) {
  return message?.toLowerCase().includes("penuh") ? "critical" : "warning";
}

function getOccupancyStatus(tersedia, total) {
  if (!total) return "normal";

  const ratio = tersedia / total;

  if (ratio === 0) return "critical";
  if (ratio <= 0.3) return "warning";

  return "normal";
}

export default function Kamar() {
  const [kamar, setKamar] = useState([]);
  const [alert, setAlert] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(true);
  const [fetching, setFetching] = useState(false);

  const fetchKamar = useCallback(async () => {
    if (fetching) return;

    setFetching(true);

    try {
      const response = await axiosInstance.get("/api/kamar");

      if (!response.data?.success) {
        throw new Error("Response backend tidak valid");
      }

      setKamar(response.data.data?.kamar_tersedia ?? []);
      setAlert(response.data.data?.alert ?? []);
      setConnected(true);
      setError("");
    } catch (err) {
      console.error("Kamar Error:", err);

      setConnected(false);

      setError(
        !navigator.onLine ? "Internet terputus" : "Koneksi ke server terputus"
      );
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

    const interval = setInterval(fetchKamar, 30000);

    return () => {
      clearInterval(interval);

      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [fetchKamar]);

  const summary = useMemo(() => {
    return kamar.reduce(
      (acc, row) => {
        acc.total += row.total_kamar ?? 0;
        acc.tersedia += row.kamar_tersedia ?? 0;
        acc.terisi += row.kamar_terisi ?? 0;

        return acc;
      },
      { total: 0, tersedia: 0, terisi: 0 }
    );
  }, [kamar]);

  const okupansi =
    summary.total > 0 ? Math.round((summary.terisi / summary.total) * 100) : 0;

  const groupedByKelas = useMemo(() => {
    const groups = {};

    kamar.forEach((row) => {
      if (!groups[row.kelas]) groups[row.kelas] = [];
      groups[row.kelas].push(row);
    });

    const orderedKeys = [
      ...ORDER_KELAS.filter((k) => groups[k]),
      ...Object.keys(groups).filter((k) => !ORDER_KELAS.includes(k)),
    ];

    return orderedKeys.map((kelas) => ({ kelas, rows: groups[kelas] }));
  }, [kamar]);

  if (loading && kamar.length === 0) {
    return (
      <section className="dashboard-section kamar-section">
        <h2 className="section-title">Ketersediaan Tempat Tidur</h2>

        <div className="kamar-summary-grid">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="card-skeleton">
              <div className="skeleton skeleton-icon" />

              <div className="skeleton-content">
                <div className="skeleton skeleton-text" />
                <div className="skeleton skeleton-number" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="dashboard-section kamar-section">
      {!connected && (
        <div className="connection-error">
          <span className="dot" />
          {error}
        </div>
      )}

      <div className="section-heading-row">
        <div>
          <span className="section-eyebrow">Rawat Inap</span>

          <h2 className="section-title">Ketersediaan Tempat Tidur</h2>

          <p className="section-description">
            Kapasitas kamar per kelas dan bangsal, diperbarui otomatis setiap
            30 detik
          </p>
        </div>

        <div className="poli-summary">
          <span>{kamar.length} Bangsal</span>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="kamar-summary-grid">
        <div className="kamar-summary-card kamar-summary-primary">
          <div className="kamar-summary-icon">
            <Bed size={18} />
          </div>

          <div className="kamar-summary-text">
            <span className="kamar-summary-label">Total Kamar</span>
            <strong className="kamar-summary-value">{summary.total}</strong>
          </div>
        </div>

        <div className="kamar-summary-card kamar-summary-success">
          <div className="kamar-summary-icon">
            <DoorOpen size={18} />
          </div>

          <div className="kamar-summary-text">
            <span className="kamar-summary-label">Tersedia</span>
            <strong className="kamar-summary-value">
              {summary.tersedia}
            </strong>
          </div>
        </div>

        <div className="kamar-summary-card kamar-summary-warning">
          <div className="kamar-summary-icon">
            <DoorClosed size={18} />
          </div>

          <div className="kamar-summary-text">
            <span className="kamar-summary-label">Terisi</span>
            <strong className="kamar-summary-value">{summary.terisi}</strong>
          </div>
        </div>

        <div className="kamar-summary-card kamar-summary-okupansi">
          <div className="kamar-summary-text kamar-okupansi-text">
            <span className="kamar-summary-label">Okupansi</span>
            <strong className="kamar-summary-value">{okupansi}%</strong>
          </div>

          <div className="kamar-okupansi-track">
            <div
              className="kamar-okupansi-fill"
              style={{ width: `${okupansi}%` }}
            />
          </div>
        </div>
      </div>

      {/* ALERT */}
      {alert.length > 0 && (
        <div className="alert-antrian-list kamar-alert-list">
          {alert.map((item, index) => {
            const severity = getAlertSeverity(item.message);

            return (
              <div
                key={`${item.kd_bangsal}-${index}`}
                className={`queue-alert ${
                  severity === "critical" ? "queue-alert-critical" : ""
                }`}
                role="alert"
              >
                <div className="queue-alert-icon">
                  <AlertTriangle size={17} />
                </div>

                <div className="queue-alert-content">
                  <span className="queue-alert-label">
                    {severity === "critical" ? "KAMAR PENUH" : "KAMAR TERBATAS"}
                  </span>

                  <p className="queue-alert-message">{item.message}</p>
                </div>

                <div className="queue-alert-indicator" />
              </div>
            );
          })}
        </div>
      )}

      {/* GROUPED BY KELAS */}
      {groupedByKelas.map(({ kelas, rows }) => (
        <div className="poli-detail-group" key={kelas}>
          <p className="poli-detail-label">
            {kelas}
            <span className="count-badge">{rows.length} Bangsal</span>
          </p>

          <div className="poli-detail-grid">
            {rows.map((row) => {
              const status = getOccupancyStatus(
                row.kamar_tersedia,
                row.total_kamar
              );

              const persen =
                row.total_kamar > 0
                  ? Math.round((row.kamar_terisi / row.total_kamar) * 100)
                  : 0;

              return (
                <div
                  className={`kamar-card kamar-card-${status}`}
                  key={row.kd_bangsal}
                >
                  <div className="kamar-card-header">
                    <span className="kamar-card-name">{row.kd_bangsal}</span>

                    <span
                      className={`status-chip ${
                        status === "critical"
                          ? "status-chip-red"
                          : status === "warning"
                          ? "status-chip-amber"
                          : "status-chip-green"
                      }`}
                    >
                      {row.kamar_tersedia}/{row.total_kamar}
                    </span>
                  </div>

                  <div className="kamar-card-track">
                    <div
                      className="kamar-card-fill"
                      style={{ width: `${persen}%` }}
                    />
                  </div>

                  <div className="kamar-card-footer">
                    <span>{row.kamar_terisi} terisi</span>
                    <span>{row.kamar_tersedia} kosong</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
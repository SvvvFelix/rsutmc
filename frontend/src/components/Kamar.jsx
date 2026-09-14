import { useCallback, useEffect, useMemo, useState } from "react";
import {
    AlertTriangle,
    Bed,
    DoorClosed,
    DoorOpen,
    RefreshCw,
} from "lucide-react";

import axiosInstance from "../utils/axiosInstance";
import "../styles/Kamar.css";

const ORDER_KELAS = [
    "Kelas 1",
    "Kelas 2",
    "Kelas 3",
    "Kelas VIP",
];

const REFRESH_INTERVAL = 30_000;

function getAlertSeverity(message) {
    return message?.toLowerCase().includes("penuh")
        ? "critical"
        : "warning";
}

function getOccupancyStatus(tersedia, total) {
    if (!total) {
        return "normal";
    }

    const ratio = tersedia / total;

    if (ratio === 0) {
        return "critical";
    }

    if (ratio <= 0.3) {
        return "warning";
    }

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
        if (fetching) {
            return;
        }

        setFetching(true);

        try {
            const response = await axiosInstance.get("api/kamar");

            if (!response.data?.success) {
                throw new Error("Response backend tidak valid");
            }

            setKamar(
                response.data.data?.kamar_tersedia ?? []
            );

            setAlert(
                response.data.data?.alert ?? []
            );

            setConnected(true);
            setError("");
        } catch (err) {
            console.error("Kamar Error:", err);

            setConnected(false);

            setError(
                !navigator.onLine
                    ? "Internet terputus"
                    : "Koneksi ke server terputus"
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

        window.addEventListener(
            "online",
            handleOnline
        );

        window.addEventListener(
            "offline",
            handleOffline
        );

        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchKamar();

        const interval = setInterval(
            fetchKamar,
            REFRESH_INTERVAL
        );

        return () => {
            clearInterval(interval);

            window.removeEventListener(
                "online",
                handleOnline
            );

            window.removeEventListener(
                "offline",
                handleOffline
            );
        };
    }, [fetchKamar]);

    const summary = useMemo(() => {
        return kamar.reduce(
            (acc, row) => {
                acc.total += Number(row.total_kamar) || 0;
                acc.tersedia += Number(row.kamar_tersedia) || 0;
                acc.terisi += Number(row.kamar_terisi) || 0;

                return acc;
            },
            {
                total: 0,
                tersedia: 0,
                terisi: 0,
            }
        );
    }, [kamar]);

    const okupansi =
        summary.total > 0
            ? Math.round(
                  (summary.terisi / summary.total) * 100
              )
            : 0;

    const groupedByKelas = useMemo(() => {
        const groups = {};

        kamar.forEach((row) => {
            if (!groups[row.kelas]) {
                groups[row.kelas] = [];
            }

            groups[row.kelas].push(row);
        });

        const orderedKeys = [
            ...ORDER_KELAS.filter(
                (kelas) => groups[kelas]
            ),
            ...Object.keys(groups).filter(
                (kelas) => !ORDER_KELAS.includes(kelas)
            ),
        ];

        return orderedKeys.map((kelas) => ({
            kelas,
            rows: groups[kelas],
        }));
    }, [kamar]);

    if (loading && kamar.length === 0) {
        return (
            <section className="dashboard-section kamar-section">
                <div className="kamar-heading">
                    <div>
                        <span className="kamar-eyebrow">
                            Rawat Inap
                        </span>

                        <h2 className="kamar-title">
                            Ketersediaan Tempat Tidur
                        </h2>

                        <p className="kamar-description">
                            Memuat data kamar dan tempat tidur...
                        </p>
                    </div>
                </div>

                <div className="kamar-summary-grid">
                    {[0, 1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="kamar-summary-card kamar-skeleton-card"
                        >
                            <div className="kamar-skeleton-icon"></div>

                            <div className="kamar-skeleton-content">
                                <div className="kamar-skeleton-label"></div>
                                <div className="kamar-skeleton-value"></div>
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
                <div className="kamar-connection-error">
                    <span className="kamar-connection-dot"></span>

                    <span>{error}</span>
                </div>
            )}

            <div className="kamar-heading">
                <div>
                    <span className="kamar-eyebrow">
                        Rawat Inap
                    </span>

                    <h2 className="kamar-title">
                        Ketersediaan Tempat Tidur
                    </h2>

                    <p className="kamar-description">
                        Kapasitas kamar per kelas dan bangsal,
                        diperbarui otomatis setiap 30 detik
                    </p>
                </div>

                <div className="kamar-heading-actions">
                    <div className="kamar-count-badge">
                        <Bed size={14} />

                        <span>
                            {kamar.length} Bangsal
                        </span>
                    </div>

                    <button
                        type="button"
                        className={`kamar-refresh ${
                            fetching ? "is-loading" : ""
                        }`}
                        onClick={fetchKamar}
                        disabled={fetching}
                        aria-label="Refresh kamar"
                    >
                        <RefreshCw size={16} />
                    </button>
                </div>
            </div>

            {/* SUMMARY */}

            <div className="kamar-summary-grid">
                <div className="kamar-summary-card">
                    <div className="kamar-summary-icon">
                        <Bed size={19} />
                    </div>

                    <div className="kamar-summary-text">
                        <span className="kamar-summary-label">
                            Total Kamar
                        </span>

                        <strong className="kamar-summary-value">
                            {summary.total}
                        </strong>
                    </div>
                </div>

                <div className="kamar-summary-card is-success">
                    <div className="kamar-summary-icon">
                        <DoorOpen size={19} />
                    </div>

                    <div className="kamar-summary-text">
                        <span className="kamar-summary-label">
                            Tersedia
                        </span>

                        <strong className="kamar-summary-value">
                            {summary.tersedia}
                        </strong>
                    </div>
                </div>

                <div className="kamar-summary-card is-warning">
                    <div className="kamar-summary-icon">
                        <DoorClosed size={19} />
                    </div>

                    <div className="kamar-summary-text">
                        <span className="kamar-summary-label">
                            Terisi
                        </span>

                        <strong className="kamar-summary-value">
                            {summary.terisi}
                        </strong>
                    </div>
                </div>

                <div className="kamar-summary-card kamar-summary-okupansi">
                    <div className="kamar-okupansi-header">
                        <span className="kamar-summary-label">
                            Okupansi
                        </span>

                        <strong className="kamar-summary-value">
                            {okupansi}%
                        </strong>
                    </div>

                    <div className="kamar-okupansi-track">
                        <div
                            className="kamar-okupansi-fill"
                            style={{
                                width: `${okupansi}%`,
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* ALERT */}

            {alert.length > 0 && (
                <div className="kamar-alert-list">
                    {alert.map((item, index) => {
                        const severity =
                            getAlertSeverity(
                                item.message
                            );

                        return (
                            <div
                                key={`${item.kd_bangsal}-${index}`}
                                className={`kamar-alert ${
                                    severity === "critical"
                                        ? "is-critical"
                                        : "is-warning"
                                }`}
                                role="alert"
                            >
                                <div className="kamar-alert-icon">
                                    <AlertTriangle
                                        size={17}
                                    />
                                </div>

                                <div className="kamar-alert-content">
                                    <span>
                                        {severity ===
                                        "critical"
                                            ? "KAMAR PENUH"
                                            : "KAMAR TERBATAS"}
                                    </span>

                                    <p>
                                        {item.message}
                                    </p>
                                </div>

                                <div className="kamar-alert-indicator"></div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* GROUPED BY KELAS */}

            {groupedByKelas.map(
                ({ kelas, rows }) => (
                    <div
                        className="kamar-group"
                        key={kelas}
                    >
                        <div className="kamar-group-header">
                            <div>
                                <span className="kamar-group-title">
                                    {kelas}
                                </span>

                                <span className="kamar-group-count">
                                    {rows.length} Bangsal
                                </span>
                            </div>
                        </div>

                        <div className="kamar-detail-grid">
                            {rows.map((row) => {
                                const status =
                                    getOccupancyStatus(
                                        row.kamar_tersedia,
                                        row.total_kamar
                                    );

                                const persen =
                                    row.total_kamar > 0
                                        ? Math.round(
                                              (row.kamar_terisi /
                                                  row.total_kamar) *
                                                  100
                                          )
                                        : 0;

                                return (
                                    <div
                                        className={`kamar-card kamar-card-${status}`}
                                        key={row.kd_bangsal}
                                    >
                                        <div className="kamar-card-header">
                                            <div>
                                                <span className="kamar-card-name">
                                                    {row.kd_bangsal}
                                                </span>
                                            </div>

                                            <span
                                                className={`kamar-status-chip is-${status}`}
                                            >
                                                {row.kamar_tersedia}/
                                                {row.total_kamar}
                                            </span>
                                        </div>

                                        <div className="kamar-card-track">
                                            <div
                                                className="kamar-card-fill"
                                                style={{
                                                    width: `${persen}%`,
                                                }}
                                            />
                                        </div>

                                        <div className="kamar-card-footer">
                                            <span>
                                                {row.kamar_terisi} terisi
                                            </span>

                                            <span>
                                                {row.kamar_tersedia} kosong
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )
            )}
        </section>
    );
}
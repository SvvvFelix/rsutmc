import { useCallback, useEffect, useRef, useState } from "react";
import {
    Activity,
    CalendarDays,
    CircleDollarSign,
    RefreshCw,
    TrendingDown,
    TrendingUp,
    Wallet,
} from "lucide-react";

import axiosInstance from "../utils/axiosInstance";
import "../styles/PendapatanHarianCard.css";

const REFRESH_INTERVAL = 30_000;

const INITIAL_DATA = {
    rawatJalan: 0,
    rawatInap: 0,
    totalHarian: 0,
    totalBulanan: 0,
};

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
});

const formatRupiah = (value) => {
    const number = Number(value);

    if (!Number.isFinite(number)) {
        return "Rp0";
    }

    return rupiahFormatter.format(number);
};

const normalizeData = (data) => {
    return {
        rawatJalan: Number(data?.rawat_jalan) || 0,
        rawatInap: Number(data?.rawat_inap) || 0,
        totalHarian: Number(data?.total_pendapatan_harian) || 0,
        totalBulanan: Number(data?.total_pendapatan_bulanan) || 0,
    };
};

const PendapatanHarianCard = () => {
    const [data, setData] = useState(INITIAL_DATA);
    const [previousTotal, setPreviousTotal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(false);
    const [lastUpdate, setLastUpdate] = useState(null);

    const dataRef = useRef(INITIAL_DATA);
    const isMountedRef = useRef(true);
    const requestRef = useRef(false);

    const fetchPendapatan = useCallback(async (isManualRefresh = false) => {
        if (requestRef.current) {
            return;
        }

        requestRef.current = true;

        if (isManualRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        try {
            const response = await axiosInstance.get("api/pendapatan");

            if (!response.data?.success) {
                throw new Error("Gagal mengambil data pendapatan");
            }

            const newData = normalizeData(response.data.data);
            const oldTotal = dataRef.current.totalHarian;

            if (oldTotal !== newData.totalHarian) {
                setPreviousTotal(oldTotal);
            }

            dataRef.current = newData;

            if (isMountedRef.current) {
                setData(newData);
                setError(false);
                setLastUpdate(new Date());
            }
        } catch (err) {
            console.error("Gagal mengambil pendapatan:", err);

            if (isMountedRef.current) {
                setError(true);
            }
        } finally {
            requestRef.current = false;

            if (isMountedRef.current) {
                setLoading(false);
                setRefreshing(false);
            }
        }
    }, []);

    useEffect(() => {
        isMountedRef.current = true;

        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchPendapatan();

        const interval = setInterval(() => {
            fetchPendapatan();
        }, REFRESH_INTERVAL);

        return () => {
            isMountedRef.current = false;
            clearInterval(interval);
        };
    }, [fetchPendapatan]);

    const totalBreakdown = data.rawatJalan + data.rawatInap;

    const rawatJalanPercentage =
        totalBreakdown > 0
            ? (data.rawatJalan / totalBreakdown) * 100
            : 0;

    const rawatInapPercentage =
        totalBreakdown > 0
            ? (data.rawatInap / totalBreakdown) * 100
            : 0;

    const trend =
        previousTotal !== null && previousTotal > 0
            ? ((data.totalHarian - previousTotal) / previousTotal) * 100
            : 0;

    const isTrendDown = trend < 0;

    const formattedTime = lastUpdate
        ? lastUpdate.toLocaleTimeString("id-ID", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              timeZone: "Asia/Makassar",
          })
        : "--:--:--";

    return (
        <section className="pendapatan-card">
            <div className="pendapatan-card-glow"></div>

            <div className="pendapatan-card-grid"></div>

            <div className="pendapatan-card-header">
                <div className="pendapatan-card-title-group">
                    <div className="pendapatan-card-icon">
                        <CircleDollarSign size={22} />
                    </div>

                    <div>
                        <span className="pendapatan-card-label">
                            Pendapatan
                        </span>

                        <h2>Pendapatan Hari Ini</h2>

                        <p>
                            Ringkasan pendapatan rawat jalan dan rawat inap
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    className={`pendapatan-card-refresh ${
                        refreshing ? "is-loading" : ""
                    }`}
                    onClick={() => fetchPendapatan(true)}
                    disabled={refreshing}
                    aria-label="Refresh pendapatan"
                >
                    <RefreshCw size={17} />
                </button>
            </div>

            <div className="pendapatan-main">
                <div className="pendapatan-main-heading">
                    <div className="pendapatan-live-badge">
                        <span className="pendapatan-live-dot"></span>
                        LIVE
                    </div>

                    <span className="pendapatan-main-caption">
                        Total pendapatan hari ini
                    </span>
                </div>

                {loading ? (
                    <div className="pendapatan-skeleton-main"></div>
                ) : (
                    <div className="pendapatan-main-value-row">
                        <div className="pendapatan-main-value">
                            {formatRupiah(data.totalHarian)}
                        </div>

                        {previousTotal !== null && trend !== 0 && (
                            <div
                                className={`pendapatan-trend ${
                                    isTrendDown ? "is-down" : "is-up"
                                }`}
                            >
                                {isTrendDown ? (
                                    <TrendingDown size={15} />
                                ) : (
                                    <TrendingUp size={15} />
                                )}

                                <span>
                                    {Math.abs(trend).toFixed(1)}%
                                </span>
                            </div>
                        )}
                    </div>
                )}

                {error && (
                    <div className="pendapatan-error">
                        Gagal mengambil data pendapatan
                    </div>
                )}
            </div>

            <div className="pendapatan-monthly">
                <div className="pendapatan-monthly-icon">
                    <CalendarDays size={19} />
                </div>

                <div className="pendapatan-monthly-content">
                    <span className="pendapatan-monthly-label">
                        Pendapatan bulan ini
                    </span>

                    <strong>
                        {formatRupiah(data.totalBulanan)}
                    </strong>
                </div>

                <Wallet
                    className="pendapatan-monthly-decoration"
                    size={52}
                />
            </div>

            <div className="pendapatan-breakdown">
                <div className="pendapatan-section-title">
                    <Activity size={16} />
                    <span>Breakdown Hari Ini</span>
                </div>

                <div className="pendapatan-ratio-bar">
                    <div
                        className="pendapatan-ratio-fill is-ralan"
                        style={{
                            width: `${rawatJalanPercentage}%`,
                        }}
                    ></div>

                    <div
                        className="pendapatan-ratio-fill is-ranap"
                        style={{
                            width: `${rawatInapPercentage}%`,
                        }}
                    ></div>
                </div>

                <div className="pendapatan-breakdown-grid">
                    <div className="pendapatan-breakdown-item">
                        <div className="pendapatan-breakdown-icon is-ralan">
                            <Activity size={17} />
                        </div>

                        <div className="pendapatan-breakdown-text">
                            <span>Rawat Jalan</span>
                            <strong>
                                {formatRupiah(data.rawatJalan)}
                            </strong>
                        </div>

                        <span className="pendapatan-share">
                            {rawatJalanPercentage.toFixed(1)}%
                        </span>
                    </div>

                    <div className="pendapatan-breakdown-divider"></div>

                    <div className="pendapatan-breakdown-item">
                        <div className="pendapatan-breakdown-icon is-ranap">
                            <Activity size={17} />
                        </div>

                        <div className="pendapatan-breakdown-text">
                            <span>Rawat Inap</span>
                            <strong>
                                {formatRupiah(data.rawatInap)}
                            </strong>
                        </div>

                        <span className="pendapatan-share">
                            {rawatInapPercentage.toFixed(1)}%
                        </span>
                    </div>
                </div>
            </div>

            <div className="pendapatan-card-footer">
                <div className="pendapatan-status">
                    <span className="pendapatan-status-dot"></span>
                    <span>Data diperbarui otomatis</span>
                </div>

                <span className="pendapatan-footer-separator">
                    •
                </span>

                <span>
                    {formattedTime} WITA
                </span>
            </div>
        </section>
    );
};

export default PendapatanHarianCard;
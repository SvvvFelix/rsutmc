import { useCallback, useEffect, useRef, useState } from "react";
import {
    Activity,
    CalendarDays,
    CircleDollarSign,
    RefreshCw,
    TrendingDown,
    TrendingUp,
} from "lucide-react";

import axiosInstance from "../utils/axiosInstance";
import "../styles/PendapatanHarianCard.css";

const REFRESH_INTERVAL = 30_000;

const INITIAL_DATA = {
    harian: { rawatJalan: 0, rawatInap: 0, total: 0 },
    bulanan: { rawatJalan: 0, rawatInap: 0, total: 0 },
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
    const harian = data?.ringkasan_total_pendapatan_harian ?? {};
    const bulanan = data?.ringkasan_total_pendapatan_bulanan ?? {};

    return {
        harian: {
            rawatJalan: Number(harian.rawat_jalan) || 0,
            rawatInap: Number(harian.rawat_inap) || 0,
            total: Number(harian.total_pendapatan_harian) || 0,
        },
        bulanan: {
            rawatJalan: Number(bulanan.total_bulanan_jalan) || 0,
            rawatInap: Number(bulanan.total_bulanan_inap) || 0,
            total: Number(bulanan.total_bulanan) || 0,
        },
    };
};

const getPercentages = (jalan, inap) => {
    const total = jalan + inap;

    if (total <= 0) {
        return { jalan: 0, inap: 0 };
    }

    return {
        jalan: (jalan / total) * 100,
        inap: (inap / total) * 100,
    };
};

const PendapatanBreakdown = ({ jalan, inap }) => {
    const pct = getPercentages(jalan, inap);

    return (
        <div className="pendapatan-breakdown">
            <div className="pendapatan-ratio-bar">
                <div
                    className="pendapatan-ratio-fill is-ralan"
                    style={{ width: `${pct.jalan}%` }}
                ></div>
                <div
                    className="pendapatan-ratio-fill is-ranap"
                    style={{ width: `${pct.inap}%` }}
                ></div>
            </div>

            <div className="pendapatan-breakdown-grid">
                <div className="pendapatan-breakdown-item">
                    <div className="pendapatan-breakdown-icon is-ralan">
                        <Activity size={15} />
                    </div>

                    <div className="pendapatan-breakdown-text">
                        <span>Rawat Jalan</span>
                        <strong>{formatRupiah(jalan)}</strong>
                    </div>

                    <span className="pendapatan-share">
                        {pct.jalan.toFixed(1)}%
                    </span>
                </div>

                <div className="pendapatan-breakdown-item">
                    <div className="pendapatan-breakdown-icon is-ranap">
                        <Activity size={15} />
                    </div>

                    <div className="pendapatan-breakdown-text">
                        <span>Rawat Inap</span>
                        <strong>{formatRupiah(inap)}</strong>
                    </div>

                    <span className="pendapatan-share">
                        {pct.inap.toFixed(1)}%
                    </span>
                </div>
            </div>
        </div>
    );
};

const PendapatanHarianCard = ({tanggal = ""}) => {
    const [data, setData] = useState(INITIAL_DATA);
    const [previousHarianTotal, setPreviousHarianTotal] = useState(null);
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
            const response = await axiosInstance.get("api/pendapatan",
                {
    params: {
        tanggal: tanggal || undefined,
    },
}
            );

            if (!response.data?.success) {
                throw new Error("Gagal mengambil data pendapatan");
            }

            const newData = normalizeData(response.data.data);
            const oldHarianTotal = dataRef.current.harian.total;

            if (oldHarianTotal !== newData.harian.total) {
                setPreviousHarianTotal(oldHarianTotal);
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
    }, [tanggal]);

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

    const trend =
        previousHarianTotal !== null && previousHarianTotal > 0
            ? ((data.harian.total - previousHarianTotal) / previousHarianTotal) * 100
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
                        <h2>Ringkasan Pendapatan</h2>
                        <p>Rawat jalan &amp; rawat inap</p>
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

            {error && (
                <div className="pendapatan-error">
                    Gagal mengambil data pendapatan
                </div>
            )}

            <div className="pendapatan-body">
                {/* HARIAN */}
                <div className="pendapatan-panel">
                    <div className="pendapatan-panel-heading">
                        <div className="pendapatan-live-badge">
                            <span className="pendapatan-live-dot"></span>
                            LIVE
                        </div>
                        <span className="pendapatan-panel-caption">
                            Pendapatan Hari Ini
                        </span>
                    </div>

                    {loading ? (
                        <div className="pendapatan-skeleton-main"></div>
                    ) : (
                        <div className="pendapatan-main-value-row">
                            <div className="pendapatan-main-value">
                                {formatRupiah(data.harian.total)}
                            </div>

                            {previousHarianTotal !== null && trend !== 0 && (
                                <div
                                    className={`pendapatan-trend ${
                                        isTrendDown ? "is-down" : "is-up"
                                    }`}
                                >
                                    {isTrendDown ? (
                                        <TrendingDown size={14} />
                                    ) : (
                                        <TrendingUp size={14} />
                                    )}
                                    <span>{Math.abs(trend).toFixed(1)}%</span>
                                </div>
                            )}
                        </div>
                    )}

                    <PendapatanBreakdown
                        jalan={data.harian.rawatJalan}
                        inap={data.harian.rawatInap}
                    />
                </div>

                <div className="pendapatan-divider"></div>

                {/* BULANAN */}
                <div className="pendapatan-panel">
                    <div className="pendapatan-panel-heading">
                        <div className="pendapatan-badge is-bulanan">
                            <CalendarDays size={12} />
                            BULAN INI
                        </div>
                        <span className="pendapatan-panel-caption">
                            Pendapatan Bulan Ini
                        </span>
                    </div>

                    {loading ? (
                        <div className="pendapatan-skeleton-main"></div>
                    ) : (
                        <div className="pendapatan-main-value-row">
                            <div className="pendapatan-main-value is-bulanan">
                                {formatRupiah(data.bulanan.total)}
                            </div>
                        </div>
                    )}

                    <PendapatanBreakdown
                        jalan={data.bulanan.rawatJalan}
                        inap={data.bulanan.rawatInap}
                    />
                </div>
            </div>

            <div className="pendapatan-card-footer">
                <div className="pendapatan-status">
                    <span className="pendapatan-status-dot"></span>
                    <span>Data diperbarui otomatis</span>
                </div>
                <span className="pendapatan-footer-separator">•</span>
                <span>{formattedTime} WITA</span>
            </div>
        </section>
    );
};

export default PendapatanHarianCard;
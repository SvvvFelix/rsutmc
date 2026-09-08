import { useCallback, useEffect, useRef, useState } from "react";

import {
  AlertCircle,
  RefreshCw,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

import axiosInstance from "../utils/axiosInstance";

import "../styles/PendapatanHarianCard.css";

// ============================================================
// CONFIG
// ============================================================

const REFRESH_INTERVAL = 30_000;

const INITIAL_DATA = {
  rawatJalan: 0,
  rawatInap: 0,
  total: 0,
};

// ============================================================
// FORMATTER
// ============================================================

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

const normalizeData = (data) => ({
  rawatJalan: Number(data?.rawatJalan) || 0,
  rawatInap: Number(data?.rawatInap) || 0,
  total: Number(data?.total) || 0,
});

// ============================================================
// COMPONENT
// ============================================================

export default function PendapatanHarianCard() {
  const [data, setData] = useState(INITIAL_DATA);
  const [previousTotal, setPreviousTotal] = useState(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const [lastUpdate, setLastUpdate] = useState(null);

  // Menyimpan data sebelumnya tanpa menyebabkan re-render.
  const dataRef = useRef(INITIAL_DATA);

  // Mencegah state update setelah component unmount.
  const isMountedRef = useRef(true);

  // Mencegah request berjalan bersamaan.
  const requestRef = useRef(false);

  // ==========================================================
  // FETCH DATA
  // ==========================================================

  const fetchPendapatan = useCallback(async () => {
    if (requestRef.current) {
      return;
    }

    requestRef.current = true;

    if (isMountedRef.current) {
      setRefreshing(true);
    }

    try {
      const response = await axiosInstance.get("/api/pendapatan-harian");

      if (!response.data?.success) {
        throw new Error("Response backend tidak valid");
      }

      const result = normalizeData(response.data?.data);

      if (!isMountedRef.current) {
        return;
      }

      // Simpan nilai sebelumnya hanya jika sudah
      // pernah mendapatkan data dari backend.
      if (dataRef.current !== INITIAL_DATA) {
        setPreviousTotal(dataRef.current.total);
      }

      dataRef.current = result;

      setData(result);
      setError(false);
      setLastUpdate(new Date());
    } catch (err) {
      console.error("Pendapatan Error:", err);

      if (!isMountedRef.current) {
        return;
      }

      setError(true);
    } finally {
      requestRef.current = false;

      if (isMountedRef.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  // ==========================================================
  // INITIAL FETCH + AUTO REFRESH
  // ==========================================================

  useEffect(() => {
    isMountedRef.current = true;

    fetchPendapatan();

    const interval = setInterval(() => {
      fetchPendapatan();
    }, REFRESH_INTERVAL);

    return () => {
      isMountedRef.current = false;
      clearInterval(interval);
    };
  }, [fetchPendapatan]);

  // ==========================================================
  // TREND
  // ==========================================================

  const trend =
    previousTotal !== null && previousTotal > 0
      ? ((data.total - previousTotal) / previousTotal) * 100
      : null;

  const showTrend = trend !== null && Math.abs(trend) >= 0.1;

  // ==========================================================
  // TIMESTAMP
  // ==========================================================

  const formattedUpdateTime = lastUpdate
    ? lastUpdate.toLocaleTimeString("id-ID", {
        timeZone: "Asia/Makassar",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div className={`pendapatan-card ${error ? "is-error" : ""}`}>
      {/* Decorative glow */}
      <div className="pendapatan-card-glow" />

      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="pendapatan-card-header">
        <div className="pendapatan-card-icon" aria-hidden="true">
          <Wallet size={20} />
        </div>

        <div className="pendapatan-card-heading">
          <p className="pendapatan-card-label">
            Pendapatan Hari Ini
          </p>

          <span className="pendapatan-card-description">
            Total pendapatan operasional
          </span>
        </div>

        <button
          type="button"
          className={`pendapatan-card-refresh ${
            refreshing ? "is-refreshing" : ""
          }`}
          onClick={fetchPendapatan}
          disabled={refreshing}
          aria-label="Muat ulang pendapatan"
          title="Muat ulang data"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* ======================================================
          MAIN VALUE
      ====================================================== */}

      <div className="pendapatan-card-body">
        {loading ? (
          <div
            className="pendapatan-skeleton"
            aria-label="Memuat pendapatan"
          />
        ) : error ? (
          <div className="pendapatan-card-error">
            <AlertCircle size={16} aria-hidden="true" />

            <span>
              Gagal memuat data pendapatan
            </span>
          </div>
        ) : (
          <div className="pendapatan-card-value-row">
            <h3 className="pendapatan-card-value">
              {formatRupiah(data.total)}
            </h3>

            {showTrend && (
              <span
                className={`pendapatan-card-trend ${
                  trend >= 0 ? "is-up" : "is-down"
                }`}
                title="Perubahan dibanding pembaruan sebelumnya"
              >
                {trend >= 0 ? (
                  <TrendingUp size={12} aria-hidden="true" />
                ) : (
                  <TrendingDown size={12} aria-hidden="true" />
                )}

                <span>
                  {Math.abs(trend).toFixed(1)}%
                </span>
              </span>
            )}
          </div>
        )}
      </div>

      {/* ======================================================
          BREAKDOWN
      ====================================================== */}

      {!loading && !error && (
        <div className="pendapatan-card-breakdown">
          <div className="pendapatan-card-breakdown-item">
            <span className="pendapatan-card-breakdown-label">
              Rawat Jalan
            </span>

            <span className="pendapatan-card-breakdown-value">
              {formatRupiah(data.rawatJalan)}
            </span>
          </div>

          <div className="pendapatan-card-breakdown-item">
            <span className="pendapatan-card-breakdown-label">
              Rawat Inap
            </span>

            <span className="pendapatan-card-breakdown-value">
              {formatRupiah(data.rawatInap)}
            </span>
          </div>
        </div>
      )}

      {/* ======================================================
          FOOTER
      ====================================================== */}

      <div className="pendapatan-card-footer">
        <span
          className={`pulse-dot ${error ? "is-error" : ""}`}
          aria-hidden="true"
        />

        <span>
          {error
            ? "Data tidak dapat diperbarui"
            : formattedUpdateTime
              ? `Diperbarui ${formattedUpdateTime} WITA`
              : "Memuat data..."}
        </span>
      </div>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/FarmasiComponentStyle.css";

const REFRESH_MS = 30000;

/* ---------- helpers ---------- */

const toNumber = (value) => Number(value) || 0;

const getToday = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Inisial dari kata pertama dan kata terakhir nama petugas
const getInitials = (name = "") => {
  const words = name.split(/[^A-Za-z0-9]+/).filter(Boolean);

  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();

  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};

const formatSyncTime = (date) => {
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
};

/**
 * Satu baris per petugas. Jika nama yang sama muncul lebih dari
 * sekali, jumlahnya digabung agar kartu tidak ganda.
 */
const groupByPetugas = (rows = []) => {
  const grouped = new Map();

  rows.forEach((row) => {
    const nama = row.nama_petugas || "Tanpa nama petugas";
    const rajal = toNumber(row.resep_rawat_jalan);
    const ranap = toNumber(row.resep_rawat_inap);

    const item = grouped.get(nama) ?? {
      nama_petugas: nama,
      rajal: 0,
      ranap: 0,
      total: 0,
    };

    item.rajal += rajal;
    item.ranap += ranap;
    item.total += rajal + ranap;

    grouped.set(nama, item);
  });

  return Array.from(grouped.values());
};

/* ---------- inline icons ---------- */

const iconProps = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const SearchIcon = () => (
  <svg {...iconProps}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const RefreshIcon = () => (
  <svg {...iconProps}>
    <path d="M21 12a9 9 0 1 1-2.6-6.4" />
    <path d="M21 4v5h-5" />
  </svg>
);

/* ---------- component ---------- */

export default function Farmasi({ hideTitle = false }) {
  const [petugasList, setPetugasList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);

  // Tanggal yang dipilih
  const [tanggal, setTanggal] = useState(getToday());

  // Mengabaikan response lama saat tanggal berganti di tengah request
  const requestId = useRef(0);

  /* ---------- fetch data ---------- */

  const fetchFarmasi = useCallback(
    async ({ silent = false } = {}) => {
      const currentId = ++requestId.current;

      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const response = await axiosInstance.get("/api/farmasi", {
          params: {
            tanggal,
          },
        });

        if (currentId !== requestId.current) return;

        setPetugasList(
          groupByPetugas(response.data?.data?.ringkasan_farmasi)
        );

        setUpdatedAt(new Date());
        setError("");
      } catch (err) {
        if (currentId !== requestId.current) return;

        setError(
          err.response?.data?.message ||
            "Data farmasi belum bisa dimuat. Periksa koneksi lalu coba lagi."
        );
      } finally {
        if (currentId === requestId.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [tanggal]
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchFarmasi();

    if (!REFRESH_MS) {
      return undefined;
    }

    const timer = setInterval(() => {
      fetchFarmasi({ silent: true });
    }, REFRESH_MS);

    return () => clearInterval(timer);
  }, [fetchFarmasi]);

  /* ---------- ringkasan ---------- */

  const totals = useMemo(() => {
    const rajal = petugasList.reduce((sum, item) => sum + item.rajal, 0);
    const ranap = petugasList.reduce((sum, item) => sum + item.ranap, 0);

    const total = rajal + ranap;

    const rajalPct = total ? (rajal / total) * 100 : 0;

    const activeCount = petugasList.filter((item) => item.total > 0).length;

    return { rajal, ranap, total, rajalPct, activeCount };
  }, [petugasList]);

  /* ---------- search (nama petugas) ---------- */

  const visible = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) {
      return petugasList;
    }

    return petugasList.filter((item) =>
      item.nama_petugas.toLowerCase().includes(search)
    );
  }, [petugasList, query]);

  /* ---------- petugas dengan resep ---------- */

  const active = useMemo(() => {
    return visible
      .filter((item) => item.total > 0)
      .sort(
        (a, b) =>
          b.total - a.total || a.nama_petugas.localeCompare(b.nama_petugas)
      );
  }, [visible]);

  /* ---------- petugas tanpa resep ---------- */

  const idle = useMemo(() => {
    return visible.filter((item) => item.total === 0);
  }, [visible]);

  /* ---------- render ---------- */

  return (
    <>
      {/* Top bar */}
      <header className="fm-topbar">
        <div>
          <h1>RSU. Tumpaan Medical Center</h1>
          <p className="fm-topbar-sub">Resep farmasi</p>
        </div>

        <div className="fm-topbar-sync">
          <span className={`fm-topbar-live ${error ? "is-off" : "is-on"}`}>
            {error ? "Terputus" : "Terhubung"}
          </span>

          <div className="fm-topbar-time">
            <span>Sinkronisasi terakhir</span>
            <strong>{formatSyncTime(updatedAt)}</strong>
          </div>

          <button
            type="button"
            className="fm-topbar-refresh"
            data-busy={loading || refreshing}
            onClick={() => fetchFarmasi({ silent: !loading })}
            disabled={loading || refreshing}
            aria-label="Muat ulang data farmasi"
          >
            <RefreshIcon />
          </button>
        </div>
      </header>

      <section className="fm" aria-labelledby="fm-title">
        {/* Header */}
        <header className="fm__head">
          <div>
            <h2
              id="fm-title"
              className={hideTitle ? "fm__sr" : "fm__title"}
            >
              Resep farmasi
            </h2>
          </div>

          <div className="fm__tools">
            {/* Tanggal */}
            <label className="fm__date">
              <span className="fm__sr">Pilih tanggal</span>

              <input
                type="date"
                value={tanggal}
                onChange={(event) => setTanggal(event.target.value)}
              />
            </label>

            {/* Search */}
            <label className="fm__search">
              <span className="fm__sr">Cari petugas</span>

              <SearchIcon />

              <input
                type="search"
                placeholder="Cari petugas"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>
        </header>

        {/* Error */}
        {error && !loading && (
          <div className="fm__error" role="alert">
            <span>{error}</span>

            <button type="button" onClick={() => fetchFarmasi()}>
              Coba lagi
            </button>
          </div>
        )}

        {/* Ringkasan */}
        <div className="fm__overview">
          <dl className="fm__stats">
            <div className="fm__stat">
              <dt>Total resep</dt>
              <dd>{totals.total}</dd>
            </div>

            <div className="fm__stat fm__stat--rajal">
              <dt>Rawat jalan</dt>
              <dd>{totals.rajal}</dd>
            </div>

            <div className="fm__stat fm__stat--ranap">
              <dt>Rawat inap</dt>
              <dd>{totals.ranap}</dd>
            </div>
          </dl>

          {/* Proporsi rawat jalan dan rawat inap */}
          <div
            className="fm__meter"
            role="img"
            aria-label={
              totals.total
                ? `${Math.round(totals.rajalPct)}% resep rawat jalan`
                : "Belum ada resep"
            }
          >
            <span
              className="fm__meter-rajal"
              style={{ width: `${totals.rajalPct}%` }}
            />

            <span
              className="fm__meter-ranap"
              style={{
                width: `${totals.total ? 100 - totals.rajalPct : 0}%`,
              }}
            />
          </div>

          <p className="fm__meter-note">
            {totals.total
              ? `${Math.round(totals.rajalPct)}% rawat jalan dari ${totals.total} resep`
              : "Belum ada resep pada tanggal ini"}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <ul
            className="fm-cards"
            aria-busy="true"
            aria-label="Memuat data farmasi"
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <li key={index} className="fm-card fm-card--skeleton" />
            ))}
          </ul>
        )}

        {/* Empty */}
        {!loading && !error && visible.length === 0 && (
          <div className="fm__empty">
            {petugasList.length === 0
              ? "Belum ada data farmasi pada tanggal ini."
              : `Tidak ada petugas yang cocok dengan "${query}".`}
          </div>
        )}

        {/* Petugas dengan resep */}
        {!loading && active.length > 0 && (
          <div className="fm__group">
            <h3 className="fm__group-title">
              Ada resep <span className="fm__badge">{active.length}</span>
            </h3>

            <ul className="fm-cards">
              {active.map((item) => {
                const pct = Math.round((item.rajal / item.total) * 100);

                return (
                  <li key={item.nama_petugas} className="fm-card">
                    <div className="fm-card__top">
                      <span className="fm-badge" aria-hidden="true">
                        {getInitials(item.nama_petugas)}
                      </span>

                      <div className="fm-card__name">
                        <strong title={item.nama_petugas}>
                          {item.nama_petugas}
                        </strong>

                        <span>Petugas farmasi</span>
                      </div>

                      <span className="fm-card__total" title="Total resep">
                        {item.total}
                      </span>
                    </div>

                    {/* Isi = rawat jalan, sisa track = rawat inap */}
                    <div
                      className="fm-bar"
                      role="img"
                      aria-label={`${pct}% dari ${item.total} resep adalah rawat jalan`}
                    >
                      <span style={{ width: `${pct}%` }} />
                    </div>

                    <div className="fm-card__foot">
                      <span className="fm-count fm-count--rajal">
                        <strong>{item.rajal}</strong>
                        rawat jalan
                      </span>

                      <span className="fm-count fm-count--ranap">
                        <strong>{item.ranap}</strong>
                        rawat inap
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Petugas tanpa resep */}
        {!loading && idle.length > 0 && (
          <div className="fm__group">
            <h3 className="fm__group-title">
              Belum ada resep <span className="fm__badge">{idle.length}</span>
            </h3>

            <ul className="fm-chips">
              {idle.map((item) => (
                <li
                  key={item.nama_petugas}
                  className="fm-chip"
                  title={item.nama_petugas}
                >
                  <span className="fm-chip__mono" aria-hidden="true">
                    {getInitials(item.nama_petugas)}
                  </span>

                  {item.nama_petugas}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
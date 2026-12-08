import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/FarmasiComponentStyle.css";

const REFRESH_MS = 30000;

const SORT_OPTIONS = [
  { key: "total", label: "Total" },
  { key: "rajal", label: "Rawat jalan" },
  { key: "ranap", label: "Rawat inap" },
];

/* ---------- helpers ---------- */

const toNumber = (value) => Number(value) || 0;

const formatNumber = (value) => value.toLocaleString("id-ID");

const toISODate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getToday = () => toISODate(new Date());

const parseISODate = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);

  return new Date(year, month - 1, day);
};

// Geser tanggal (format YYYY-MM-DD) sebanyak `delta` hari
const shiftDate = (iso, delta) => {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + delta);

  return toISODate(date);
};

// Contoh: "Selasa, 8 Desember 2026"
const formatLongDate = (iso) =>
  parseISODate(iso).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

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
      timeZone: "Asia/Makassar",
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
  width: 16,
  height: 16,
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

const ChevronLeftIcon = () => (
  <svg {...iconProps}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg {...iconProps}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const CloseIcon = () => (
  <svg {...iconProps} width={14} height={14}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

/* ---------- component ---------- */

export default function Farmasi({ hideTitle = false }) {
  const [petugasList, setPetugasList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState("total");
  const [updatedAt, setUpdatedAt] = useState(null);

  // Tanggal yang dipilih
  const [tanggal, setTanggal] = useState(getToday());

  // Mengabaikan response lama saat tanggal berganti di tengah request
  const requestId = useRef(0);

  const today = getToday();
  const isToday = tanggal === today;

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
      // Tab tidak terlihat: tidak perlu memuat ulang
      if (document.hidden) return;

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
    const ranapPct = total ? 100 - rajalPct : 0;

    const activeCount = petugasList.filter((item) => item.total > 0).length;

    // Pembanding lebar bar antar petugas (tidak berubah saat mencari)
    const maxTotal = Math.max(1, ...petugasList.map((item) => item.total));

    return { rajal, ranap, total, rajalPct, ranapPct, activeCount, maxTotal };
  }, [petugasList]);

  /* ---------- peringkat (semua petugas yang punya resep) ---------- */

  const ranked = useMemo(() => {
    return petugasList
      .filter((item) => item.total > 0)
      .sort(
        (a, b) =>
          b[sortKey] - a[sortKey] ||
          b.total - a.total ||
          a.nama_petugas.localeCompare(b.nama_petugas)
      )
      .map((item, index) => ({ ...item, rank: index + 1 }));
  }, [petugasList, sortKey]);

  /* ---------- search (nama petugas) ---------- */

  const search = query.trim().toLowerCase();

  const active = useMemo(() => {
    if (!search) return ranked;

    return ranked.filter((item) =>
      item.nama_petugas.toLowerCase().includes(search)
    );
  }, [ranked, search]);

  const idle = useMemo(() => {
    return petugasList.filter(
      (item) =>
        item.total === 0 &&
        (!search || item.nama_petugas.toLowerCase().includes(search))
    );
  }, [petugasList, search]);

  const hasData = petugasList.length > 0;
  const isEmpty = !loading && !error && active.length === 0 && idle.length === 0;

  const handleDateChange = (event) => {
    // Input date bisa dikosongkan pengguna; abaikan agar request tidak kosong
    if (event.target.value) {
      setTanggal(event.target.value);
    }
  };

  /* ---------- render ---------- */

  return (
    <>
      {/* Top bar */}
      <header className="farm-topbar">
        <div className="farm-topbar__title">
          <h1>RSU. Tumpaan Medical Center</h1>
          <p>Resep farmasi</p>
        </div>

        <div className="farm-topbar__sync">
          <span
            className={`farm-status ${error ? "is-off" : "is-on"}`}
            role="status"
          >
            <i aria-hidden="true" />
            {error ? "Terputus" : "Terhubung"}
          </span>

          <div className="farm-topbar__time">
            <span>Sinkronisasi terakhir</span>
            <strong>{formatSyncTime(updatedAt)}</strong>
          </div>

          <button
            type="button"
            className="farm-iconbtn"
            data-busy={loading || refreshing}
            onClick={() => fetchFarmasi({ silent: !loading })}
            disabled={loading || refreshing}
            aria-label="Muat ulang data farmasi"
            title="Muat ulang"
          >
            <RefreshIcon />
          </button>
        </div>
      </header>

      <section className="farm" aria-labelledby="farm-title">
        <div className="farm__panel">
          {/* Header panel */}
          <header className="farm__head">
            <div className="farm__heading">
              <h2
                id="farm-title"
                className={hideTitle ? "farm__sr" : "farm__title"}
              >
                Resep farmasi
              </h2>

              <p className="farm__date-label">{formatLongDate(tanggal)}</p>
            </div>

            <div className="farm__tools">
              {/* Tanggal */}
              <div className="farm__datebox">
                <button
                  type="button"
                  className="farm__nav"
                  onClick={() => setTanggal(shiftDate(tanggal, -1))}
                  aria-label="Hari sebelumnya"
                >
                  <ChevronLeftIcon />
                </button>

                <label className="farm__date">
                  <span className="farm__sr">Pilih tanggal</span>

                  <input
                    type="date"
                    value={tanggal}
                    max={today}
                    onChange={handleDateChange}
                  />
                </label>

                <button
                  type="button"
                  className="farm__nav"
                  onClick={() => setTanggal(shiftDate(tanggal, 1))}
                  disabled={isToday}
                  aria-label="Hari berikutnya"
                >
                  <ChevronRightIcon />
                </button>

                {!isToday && (
                  <button
                    type="button"
                    className="farm__today"
                    onClick={() => setTanggal(today)}
                  >
                    Hari ini
                  </button>
                )}
              </div>

              {/* Search */}
              <label className="farm__search">
                <span className="farm__sr">Cari petugas</span>

                <SearchIcon />

                <input
                  type="search"
                  placeholder="Cari petugas"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />

                {query && (
                  <button
                    type="button"
                    className="farm__search-clear"
                    onClick={() => setQuery("")}
                    aria-label="Hapus pencarian"
                  >
                    <CloseIcon />
                  </button>
                )}
              </label>
            </div>
          </header>

          {/* Error */}
          {error && !loading && (
            <div className="farm__error" role="alert">
              <span>{error}</span>

              <button type="button" onClick={() => fetchFarmasi()}>
                Coba lagi
              </button>
            </div>
          )}

          {/* Ringkasan: skeleton saat memuat, disembunyikan jika tidak ada data */}
          {loading && (
            <div
              className="farm__overview farm__overview--skeleton"
              aria-busy="true"
              aria-label="Memuat ringkasan"
            >
              <span className="farm-skel farm-skel--stats" />
              <span className="farm-skel farm-skel--meter" />
            </div>
          )}

          {!loading && hasData && (
            <div className="farm__overview">
              <dl className="farm__stats">
                <div className="farm__stat farm__stat--total">
                  <dt>Total resep</dt>
                  <dd>{formatNumber(totals.total)}</dd>
                </div>

                <div className="farm__stat farm__stat--rajal">
                  <dt>Rawat jalan</dt>
                  <dd>{formatNumber(totals.rajal)}</dd>
                </div>

                <div className="farm__stat farm__stat--ranap">
                  <dt>Rawat inap</dt>
                  <dd>{formatNumber(totals.ranap)}</dd>
                </div>

                <div className="farm__stat">
                  <dt>Petugas aktif</dt>
                  <dd>
                    {totals.activeCount}
                    <small>/{petugasList.length}</small>
                  </dd>
                </div>
              </dl>

              {/* Proporsi rawat jalan dan rawat inap */}
              <div
                className="farm__meter"
                role="img"
                aria-label={
                  totals.total
                    ? `${Math.round(totals.rajalPct)}% resep rawat jalan, ${Math.round(totals.ranapPct)}% rawat inap`
                    : "Belum ada resep"
                }
              >
                <span
                  className="farm__meter-rajal"
                  style={{ width: `${totals.rajalPct}%` }}
                />

                <span
                  className="farm__meter-ranap"
                  style={{ width: `${totals.ranapPct}%` }}
                />
              </div>

              <p className="farm__meter-note">
                {totals.total
                  ? `${Math.round(totals.rajalPct)}% rawat jalan dari ${formatNumber(totals.total)} resep`
                  : "Belum ada resep pada tanggal ini"}
              </p>
            </div>
          )}

          {/* Loading kartu */}
          {loading && (
            <ul
              className="farm-cards"
              aria-busy="true"
              aria-label="Memuat data farmasi"
            >
              {Array.from({ length: 3 }).map((_, index) => (
                <li key={index} className="farm-card farm-card--skeleton">
                  <span className="farm-skel farm-skel--row" />
                  <span className="farm-skel farm-skel--bar" />
                  <span className="farm-skel farm-skel--foot" />
                </li>
              ))}
            </ul>
          )}

          {/* Empty */}
          {isEmpty && (
            <div className="farm__empty">
              {!hasData ? (
                <>
                  <strong>Belum ada data farmasi</strong>
                  <p>
                    Tidak ada data pada {formatLongDate(tanggal)}. Pilih
                    tanggal lain untuk melihat resep.
                  </p>
                </>
              ) : (
                <>
                  <strong>Petugas tidak ditemukan</strong>
                  <p>
                    Tidak ada petugas yang cocok dengan &quot;{query}&quot;.
                  </p>

                  <button type="button" onClick={() => setQuery("")}>
                    Hapus pencarian
                  </button>
                </>
              )}
            </div>
          )}

          {/* Petugas dengan resep */}
          {!loading && active.length > 0 && (
            <div className="farm__group">
              <div className="farm__group-head">
                <h3 className="farm__group-title">
                  Ada resep{" "}
                  <span className="farm__badge">{active.length}</span>
                </h3>

                {ranked.length > 1 && (
                  <div className="farm__sort">
                    <span id="farm-sort-label">Urutkan</span>

                    <div
                      className="farm__sort-group"
                      role="group"
                      aria-labelledby="farm-sort-label"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <button
                          key={option.key}
                          type="button"
                          className="farm__sort-btn"
                          aria-pressed={sortKey === option.key}
                          onClick={() => setSortKey(option.key)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <ul className="farm-cards">
                {active.map((item) => {
                  const pct = Math.round((item.rajal / item.total) * 100);
                  const isTop = item.rank === 1 && ranked.length > 1;

                  return (
                    <li
                      key={item.nama_petugas}
                      className={`farm-card${isTop ? " farm-card--top" : ""}`}
                    >
                      <div className="farm-card__top">
                        <span className="farm-avatar" aria-hidden="true">
                          {getInitials(item.nama_petugas)}
                        </span>

                        <div className="farm-card__name">
                          <strong title={item.nama_petugas}>
                            {item.nama_petugas}
                          </strong>

                          <span>Peringkat {item.rank}</span>
                        </div>

                        <div className="farm-card__total" title="Total resep">
                          <strong>{formatNumber(item.total)}</strong>
                          <span>resep</span>
                        </div>
                      </div>

                      {/* Panjang bar dibandingkan dengan petugas tersibuk */}
                      <div
                        className="farm-bar"
                        role="img"
                        aria-label={`${item.rajal} rawat jalan dan ${item.ranap} rawat inap (${pct}% rawat jalan)`}
                      >
                        <span
                          className="farm-bar__rajal"
                          style={{
                            width: `${(item.rajal / totals.maxTotal) * 100}%`,
                          }}
                        />

                        <span
                          className="farm-bar__ranap"
                          style={{
                            width: `${(item.ranap / totals.maxTotal) * 100}%`,
                          }}
                        />
                      </div>

                      <div className="farm-card__foot">
                        <span className="farm-count farm-count--rajal">
                          <strong>{formatNumber(item.rajal)}</strong>
                          rawat jalan
                        </span>

                        <span className="farm-count farm-count--ranap">
                          <strong>{formatNumber(item.ranap)}</strong>
                          rawat inap
                        </span>

                        <span className="farm-card__pct">
                          {pct}% rawat jalan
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
            <div className="farm__group">
              <h3 className="farm__group-title">
                Belum ada resep{" "}
                <span className="farm__badge">{idle.length}</span>
              </h3>

              <ul className="farm-chips">
                {idle.map((item) => (
                  <li
                    key={item.nama_petugas}
                    className="farm-chip"
                    title={item.nama_petugas}
                  >
                    <span className="farm-chip__mono" aria-hidden="true">
                      {getInitials(item.nama_petugas)}
                    </span>

                    {item.nama_petugas}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
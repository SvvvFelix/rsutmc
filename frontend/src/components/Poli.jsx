import { useCallback, useEffect, useMemo, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/Poli.css";

const REFRESH_MS = 30000;
const URGENT_THRESHOLD = 10;

/* ---------- helpers ---------- */

const toNumber = (value) => Number(value) || 0;

const getToday = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getInitials = (name = "") => {
  const words = name
    .replace(/^(poli|unit)\s+/i, "")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean);

  if (words.length === 0) return "?";
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return (words[0][0] + words[1][0]).toUpperCase();
};

const getAlertText = (alert) =>
  typeof alert === "string"
    ? alert
    : alert?.message || alert?.pesan || "";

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
 * Response backend berisi satu baris per dokter, sehingga kd_poli
 * yang sama bisa muncul berkali-kali. Di sini baris dikelompokkan
 * per kd_poli, total poli dijumlahkan, dan rincian dokter disimpan.
 */
const groupByPoli = (rows = []) => {
  const grouped = new Map();

  rows.forEach((row) => {
    const sudah = toNumber(row.sudah_diperiksa);
    const belum = toNumber(row.belum_diperiksa);

    if (!grouped.has(row.kd_poli)) {
      grouped.set(row.kd_poli, {
        kd_poli: row.kd_poli,
        nama_poli: row.nama_poli,
        sudah_diperiksa: 0,
        belum_diperiksa: 0,
        total: 0,
        dokter: new Map(),
      });
    }

    const item = grouped.get(row.kd_poli);

    item.sudah_diperiksa += sudah;
    item.belum_diperiksa += belum;
    item.total += sudah + belum;

    // Dokter yang sama di poli yang sama digabung
    const namaDokter = row.nama_dokter || "Tanpa nama dokter";
    const dokter = item.dokter.get(namaDokter) ?? {
      nama_dokter: namaDokter,
      sudah_diperiksa: 0,
      belum_diperiksa: 0,
    };

    dokter.sudah_diperiksa += sudah;
    dokter.belum_diperiksa += belum;
    item.dokter.set(namaDokter, dokter);
  });

  return Array.from(grouped.values()).map((item) => ({
    ...item,
    dokter: Array.from(item.dokter.values()),
  }));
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

const AlertIcon = () => (
  <svg {...iconProps}>
    <path d="M12 9v4M12 17h.01" />
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
  </svg>
);

/* ---------- component ---------- */

export default function Poli({ hideTitle = false }) {
  const [poliList, setPoliList] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);

  // Tanggal yang dipilih
  const [tanggal, setTanggal] = useState(getToday());

  /* ---------- fetch data ---------- */

  const fetchPoli = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const response = await axiosInstance.get("/api/poli", {
          params: {
            tanggal,
          },
        });

        const poli = response.data?.data?.poli;

        setPoliList(groupByPoli(poli?.ringkasan_poli));
        setAlerts(poli?.alertMessage ?? []);

        setUpdatedAt(new Date());
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Data poli belum bisa dimuat. Periksa koneksi lalu coba lagi."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [tanggal]
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPoli();

    if (!REFRESH_MS) {
      return undefined;
    }

    const timer = setInterval(() => {
      fetchPoli({ silent: true });
    }, REFRESH_MS);

    return () => clearInterval(timer);
  }, [fetchPoli]);

  /* ---------- ringkasan ---------- */

  const totals = useMemo(() => {
    const sudah = poliList.reduce(
      (total, poli) => total + poli.sudah_diperiksa,
      0
    );

    const belum = poliList.reduce(
      (total, poli) => total + poli.belum_diperiksa,
      0
    );

    const total = sudah + belum;

    const donePct = total ? (sudah / total) * 100 : 0;

    const activeCount = poliList.filter((poli) => poli.total > 0).length;

    return {
      sudah,
      belum,
      total,
      donePct,
      activeCount,
    };
  }, [poliList]);

  /* ---------- search (poli, kode, atau nama dokter) ---------- */

  const visible = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) {
      return poliList;
    }

    return poliList.filter(
      (poli) =>
        poli.nama_poli.toLowerCase().includes(search) ||
        poli.kd_poli.toLowerCase().includes(search) ||
        poli.dokter.some((dokter) =>
          dokter.nama_dokter.toLowerCase().includes(search)
        )
    );
  }, [poliList, query]);

  /* ---------- poli aktif ---------- */

  const active = useMemo(() => {
    return visible
      .filter((poli) => poli.total > 0)
      .sort(
        (a, b) =>
          b.belum_diperiksa - a.belum_diperiksa ||
          b.sudah_diperiksa - a.sudah_diperiksa
      );
  }, [visible]);

  /* ---------- poli kosong ---------- */

  const idle = useMemo(() => {
    return visible.filter((poli) => poli.total === 0);
  }, [visible]);

  /* ---------- alert ---------- */

  const alertTexts = alerts.map(getAlertText).filter(Boolean);

  /* ---------- render ---------- */

  return (
    <>
      {/* Top bar */}
      <header className="ps-topbar">
        <div>
          <h1>RSU. Tumpaan Medical Center</h1>
          <p className="ps-topbar-sub">Antrean poliklinik</p>
        </div>

        <div className="ps-topbar-sync">
          <span className={`ps-topbar-live ${error ? "is-off" : "is-on"}`}>
            {error ? "Terputus" : "Terhubung"}
          </span>

          <div className="ps-topbar-time">
            <span>Sinkronisasi terakhir</span>
            <strong>{formatSyncTime(updatedAt)}</strong>
          </div>

          <button
            type="button"
            className="ps-topbar-refresh"
            data-busy={loading || refreshing}
            onClick={() => fetchPoli({ silent: !loading })}
            disabled={loading || refreshing}
            aria-label="Muat ulang data poli"
          >
            <RefreshIcon />
          </button>
        </div>
      </header>

      <section className="ps" aria-labelledby="ps-title">
        {/* Header */}
        <header className="ps__head">
          <div>
            <h2
              id="ps-title"
              className={hideTitle ? "ps__sr" : "ps__title"}
            >
              Antrean poliklinik hari ini
            </h2>
          </div>

          <div className="ps__tools">
            {/* Tanggal */}
            <label className="ps__date">
              <span className="ps__sr">Pilih tanggal</span>

              <input
                type="date"
                value={tanggal}
                onChange={(event) => setTanggal(event.target.value)}
              />
            </label>

            {/* Search */}
            <label className="ps__search">
              <span className="ps__sr">Cari poli atau dokter</span>

              <SearchIcon />

              <input
                type="search"
                placeholder="Cari poli atau dokter"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>
        </header>

        {/* Error */}
        {error && !loading && (
          <div className="ps__error" role="alert">
            <span>{error}</span>

            <button type="button" onClick={() => fetchPoli()}>
              Coba lagi
            </button>
          </div>
        )}

        {/* Alert dari backend */}
        {alertTexts.length > 0 && (
          <ul className="ps__alerts" role="alert">
            {alertTexts.map((text, index) => (
              <li key={index}>
                <AlertIcon />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Ringkasan */}
        <div className="ps__overview">
          <dl className="ps__stats">
            <div className="ps__stat ps__stat--wait">
              <dt>Belum diperiksa</dt>
              <dd>{totals.belum}</dd>
            </div>

            <div className="ps__stat ps__stat--done">
              <dt>Sudah diperiksa</dt>
              <dd>{totals.sudah}</dd>
            </div>

            <div className="ps__stat">
              <dt>Poli aktif</dt>

              <dd>
                {totals.activeCount}
                <small>/{poliList.length}</small>
              </dd>
            </div>
          </dl>

          {/* Progress */}
          <div
            className="ps__meter"
            role="img"
            aria-label={
              totals.total
                ? `${Math.round(totals.donePct)}% pasien sudah diperiksa`
                : "Belum ada pasien"
            }
          >
            <span
              className="ps__meter-done"
              style={{ width: `${totals.donePct}%` }}
            />

            <span
              className="ps__meter-wait"
              style={{
                width: `${totals.total ? 100 - totals.donePct : 0}%`,
              }}
            />
          </div>

          <p className="ps__meter-note">
            {totals.total
              ? `${Math.round(totals.donePct)}% dari ${totals.total} pasien sudah diperiksa`
              : "Belum ada pasien terdaftar hari ini"}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <ul
            className="ps-cards"
            aria-busy="true"
            aria-label="Memuat data poli"
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <li key={index} className="ps-card ps-card--skeleton" />
            ))}
          </ul>
        )}

        {/* Empty */}
        {!loading && !error && visible.length === 0 && (
          <div className="ps__empty">
            {poliList.length === 0
              ? "Belum ada data poliklinik."
              : `Tidak ada poli atau dokter yang cocok dengan "${query}".`}
          </div>
        )}

        {/* Poli dengan pasien */}
        {!loading && active.length > 0 && (
          <div className="ps__group">
            <h3 className="ps__group-title">
              Ada pasien <span className="ps__badge">{active.length}</span>
            </h3>

            <ul className="ps-cards">
              {active.map((poli) => {
                const pct = poli.total
                  ? Math.round((poli.sudah_diperiksa / poli.total) * 100)
                  : 0;

                const urgent = poli.belum_diperiksa >= URGENT_THRESHOLD;

                const clear = poli.belum_diperiksa === 0;

                const state = urgent ? "urgent" : clear ? "clear" : "busy";

                return (
                  <li
                    key={poli.kd_poli}
                    className={`ps-card ps-card--${state}`}
                  >
                    <div className="ps-card__top">
                      <span className="ps-badge" aria-hidden="true">
                        {getInitials(poli.nama_poli)}
                      </span>

                      <div className="ps-card__name">
                        <strong title={poli.nama_poli}>{poli.nama_poli}</strong>

                        <span>{poli.kd_poli}</span>
                      </div>

                      {urgent && (
                        <span className="ps-pill ps-pill--urgent">Padat</span>
                      )}

                      {clear && (
                        <span className="ps-pill ps-pill--clear">Selesai</span>
                      )}
                    </div>

                    {/* Progress pemeriksaan */}
                    <div
                      className="ps-bar"
                      role="img"
                      aria-label={`${pct}% dari ${poli.total} pasien sudah diperiksa`}
                    >
                      <span style={{ width: `${pct}%` }} />
                    </div>

                    {/* Detail */}
                    <div className="ps-card__foot">
                      <span className="ps-count ps-count--wait">
                        <strong>{poli.belum_diperiksa}</strong>
                        belum
                      </span>

                      <span className="ps-count ps-count--done">
                        <strong>{poli.sudah_diperiksa}</strong>
                        sudah
                      </span>

                      <span className="ps-card__pct">{pct}%</span>
                    </div>

                    {/* Rincian per dokter */}
                    <ul className="ps-docs" aria-label="Rincian per dokter">
                      {poli.dokter.map((dokter) => (
                        <li key={dokter.nama_dokter} className="ps-doc">
                          <span
                            className="ps-doc__name"
                            title={dokter.nama_dokter}
                          >
                            {dokter.nama_dokter}
                          </span>

                          <span
                            className="ps-doc__count"
                            title="belum / sudah diperiksa"
                          >
                            <strong className="is-wait">
                              {dokter.belum_diperiksa}
                            </strong>
                            <span>/</span>
                            <strong className="is-done">
                              {dokter.sudah_diperiksa}
                            </strong>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Poli tanpa pasien */}
        {!loading && idle.length > 0 && (
          <div className="ps__group">
            <h3 className="ps__group-title">
              Belum ada pasien <span className="ps__badge">{idle.length}</span>
            </h3>

            <ul className="ps-chips">
              {idle.map((poli) => (
                <li
                  key={poli.kd_poli}
                  className="ps-chip"
                  title={`${poli.kd_poli} · ${poli.dokter
                    .map((dokter) => dokter.nama_dokter)
                    .join(", ")}`}
                >
                  <span className="ps-chip__mono" aria-hidden="true">
                    {getInitials(poli.nama_poli)}
                  </span>

                  {poli.nama_poli}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
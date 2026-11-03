import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

import axiosInstance from "../utils/axiosInstance";

import PendapatanHarianCard from "../components/PendapatanHarianCard";
import Chart from "../components/Chart";

import "../styles/DashboardPageStyle.css";

/* =========================================================
 * CONSTANTS
 * ========================================================= */

const REFRESH_INTERVAL_MS = 30_000;

/**
 * Konfigurasi poliklinik (dibuat sekali, di luar komponen).
 * `key`   = nama objek di payload API (contoh: "poli_Penyakit_Dalam")
 * `field` = sufiks field total di dalam objek (total_<field>)
 */
const POLI_CONFIG = [
  { key: "poli_Penyakit_Dalam", title: "Penyakit Dalam", field: "penyakit_dalam" },
  { key: "poli_Anak", title: "Pediatri / Anak", field: "pediatri_anak" },
  { key: "poli_Bedah", title: "Bedah", field: "bedah" },
  { key: "poli_Kandungan_Kebidanan", title: "Kandungan & Kebidanan", field: "kandungan_kebidanan" },
  { key: "poli_Neurologi_Saraf", title: "Neurologi / Saraf", field: "neurologi_saraf" },
  { key: "poli_Jantung_Pembuluh_Darah", title: "Jantung & Pembuluh Darah", field: "jantung_pembuluh_darah" },
  { key: "poli_Rehabilitasi_Medik", title: "Rehabilitasi Medik", field: "rehabilitasi_medik" },
  { key: "poli_Kulit_Kelamin", title: "Kulit & Kelamin", field: "kulit_kelamin" },
  { key: "poli_Tht_Kl", title: "THT - KL", field: "tht_kl" },
  { key: "poli_Mata", title: "Mata", field: "mata" },
  { key: "poli_Geriatri", title: "Geriatri", field: "geriatri" },
  { key: "poli_Orthopedi", title: "Orthopedi", field: "orthopedi" },
  { key: "poli_Urologi", title: "Urologi", field: "urologi" },
  { key: "poli_Gigi_Mulut", title: "Gigi & Mulut", field: "gigi_mulut" },
  { key: "poli_Tb_Dots", title: "TB-DOTS", field: "tb_dots" },
  { key: "poli_VCT", title: "VCT", field: "vct" },
  { key: "poli_Umum_Mcu", title: "Umum / MCU", field: "umum_mcu" },
];

// Daftar laboratorium: field = nama properti di dashboard.laboratorium
const LAB_CONFIG = [
  { field: "total_laboratorium_ralan", title: "Lab rawat jalan" },
  { field: "total_laboratorium_ranap", title: "Lab rawat inap" },
  { field: "total_laboratorium_pk", title: "Patologi klinik" },
  { field: "total_laboratorium_pa", title: "Patologi anatomi" },
  { field: "total_laboratorium_mb", title: "Mikrobiologi" },
];

// Status pemeriksaan: field = nama properti di dashboard.pasien
const STATUS_CONFIG = [
  { field: "total_pasien_diperiksa", title: "Sudah diperiksa", tone: "teal" },
  { field: "total_pasien_belum_diperiksa", title: "Belum diperiksa", tone: "amber" },
  { field: "total_pasien_dirujuk", title: "Dirujuk", tone: "blue" },
  { field: "total_pasien_batal_periksa", title: "Batal periksa", tone: "muted" },
  { field: "total_pasien_pulang_paksa", title: "Pulang paksa", tone: "red" },
  { field: "total_pasien_meninggal", title: "Meninggal", tone: "red" },
];

// Farmasi: field = nama properti di dashboard.farmasi
const FARMASI_CONFIG = [
  { field: "total_farmasi_rawat_jalan", title: "Farmasi rawat jalan" },
  { field: "total_farmasi_rawat_inap", title: "Farmasi rawat inap" },
];

// Bedah: field = nama properti di dashboard.Bedah (huruf besar "B").
// Berbeda dengan poli_Bedah, yang menghitung kunjungan poli.
const BEDAH_CONFIG = [
  { field: "total_antrian_operasi", title: "Menunggu", tone: "amber" },
  { field: "total_operasi_berlangsung", title: "Sedang berlangsung", tone: "teal" },
  { field: "total_operasi_selesai", title: "Selesai", tone: "blue" },
];

/* =========================================================
 * HELPERS
 * ========================================================= */

const num = (value) => Number(value) || 0;

const formatNumber = (value) => value.toLocaleString("id-ID");

function toPercent(part, total) {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

/** Lebar bar dalam persen; nilai > 0 selalu tampak (min 3%). */
function barWidth(value, base) {
  if (!base || value <= 0) return 0;
  return Math.min(Math.max((value / base) * 100, 3), 100);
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

/** Tanggal lokal hari ini dalam format YYYY-MM-DD (cocok untuk <input type="date">). */
function todayISO() {
  return new Date().toLocaleDateString("en-CA");
}

/** "2026-10-24" -> "24 Oktober 2026" */
function formatTanggal(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* =========================================================
 * SUBCOMPONENTS
 * ========================================================= */

/** Satu baris "label ........ angka" untuk daftar ringkasan. */
function StatRow({ label, value, tone }) {
  return (
    <div className={`ds-row ${tone ? `tone-${tone}` : ""}`}>
      <dt>{label}</dt>
      <dd>{formatNumber(value)}</dd>
    </div>
  );
}

/** Bar tersegmentasi dua bagian (mis. lama vs baru). */
function SplitBar({ a, b, label }) {
  const total = a + b;
  const pctA = total > 0 ? (a / total) * 100 : 0;

  return (
    <div className="ds-split" role="img" aria-label={label}>
      <span className="ds-split-a" style={{ width: `${pctA}%` }} />
      <span className="ds-split-b" style={{ width: `${total > 0 ? 100 - pctA : 0}%` }} />
    </div>
  );
}

function SectionHead({ title, description, aside }) {
  return (
    <header className="ds-head">
      <div>
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {aside}
    </header>
  );
}

/**
 * Tabel dengan bar proporsional, dipakai oleh status, laboratorium, farmasi, bedah, dan poli.
 *
 * rows      : [{ id, title, total, tone? }]
 * barBase   : nilai yang dianggap 100% untuk bar
 * shareBase : jika diisi, tampilkan kolom "Porsi" terhadap nilai ini
 */
function BarTable({ labelHead, valueHead, rows, barBase, shareBase }) {
  const showShare = shareBase !== undefined;

  return (
    <div className="ds-table-wrap">
      <table className="ds-table">
        <thead>
          <tr>
            <th scope="col">{labelHead}</th>
            <th scope="col" className="col-bar">
              <span className="visually-hidden">Perbandingan</span>
            </th>
            <th scope="col" className="col-num">{valueHead}</th>
            {showShare && (
              <th scope="col" className="col-num col-share">Porsi</th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, title, total, tone }) => (
            <tr
              key={id}
              className={[tone && `tone-${tone}`, total === 0 && "is-idle"].filter(Boolean).join(" ")}
            >
              <th scope="row">{title}</th>
              <td className="col-bar">
                <span className="ds-bar" aria-hidden="true">
                  <span style={{ width: `${barWidth(total, barBase)}%` }} />
                </span>
              </td>
              <td className="col-num col-value">{formatNumber(total)}</td>
              {showShare && (
                <td className="col-num col-share">{toPercent(total, shareBase)}%</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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

  // Filter tanggal (YYYY-MM-DD). Kosong = hari ini (mode live).
  const [tanggal, setTanggal] = useState("");

  // Penanda request terbaru: respons lama (mis. setelah ganti tanggal)
  // diabaikan supaya tidak menimpa data tanggal yang sedang dipilih.
  const requestIdRef = useRef(0);

  /* ---------- data fetching ---------- */

  const fetchDashboard = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setFetching(true);

    try {
      const response = await axiosInstance.get("/api/data-harian", {
        params: { tanggal: tanggal || undefined },
      });

      if (requestId !== requestIdRef.current) return;

      if (!response.data?.success) {
        throw new Error("Response backend tidak valid");
      }

      setDashboard(response.data.data);
      setConnected(true);
      setError("");
      setLastUpdate(new Date());
    } catch (err) {
      if (requestId !== requestIdRef.current) return;

      console.error("Dashboard Error:", err);

      setConnected(false);
      setError(!navigator.onLine ? "Internet terputus" : "Koneksi ke server terputus");
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
        setFetching(false);
      }
    }
  }, [tanggal]);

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

    // Auto-refresh hanya untuk hari ini; data tanggal lampau tidak berubah.
    const interval = tanggal ? null : setInterval(fetchDashboard, REFRESH_INTERVAL_MS);

    return () => {
      if (interval) clearInterval(interval);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [fetchDashboard, tanggal]);

  /* ---------- derived data ---------- */

  const handleTanggalChange = (event) => {
    const value = event.target.value;

    // Kosong atau sama dengan hari ini -> kembali ke mode live.
    setTanggal(!value || value === todayISO() ? "" : value);
  };

  const periode = tanggal ? formatTanggal(tanggal) : "hari ini";

  const alertMessages = dashboard?.alertAntrianPasien?.alertMessage ?? [];

  const pasien = {
    total: num(dashboard?.pasien?.total_pasien),
    lama: num(dashboard?.pasien?.total_pasien_lama),
    baru: num(dashboard?.pasien?.total_pasien_baru),
    bayar: num(dashboard?.pasien?.total_bayar_pasien),
    belumBayar: num(dashboard?.pasien?.total_belum_bayar_pasien),
  };

  const layanan = {
    ralan: num(dashboard?.ringkasan?.total_ralan),
    ranap: num(dashboard?.ringkasan?.total_ranap),
    igd: num(dashboard?.ringkasan?.total_igd),
    gawat: num(dashboard?.ringkasan?.total_gawat_darurat),
  };

  const statusRows = useMemo(
    () =>
      STATUS_CONFIG.map(({ field, title, tone }) => ({
        id: field,
        title,
        tone,
        total: num(dashboard?.pasien?.[field]),
      })),
    [dashboard]
  );

  const labRows = useMemo(
    () =>
      LAB_CONFIG.map(({ field, title }) => ({
        id: field,
        title,
        total: num(dashboard?.laboratorium?.[field]),
      })),
    [dashboard]
  );

  const labMax = useMemo(() => Math.max(0, ...labRows.map((l) => l.total)), [labRows]);

  const farmasiTotal = num(dashboard?.farmasi?.total_farmasi);

  const farmasiRows = useMemo(
    () =>
      FARMASI_CONFIG.map(({ field, title }) => ({
        id: field,
        title,
        total: num(dashboard?.farmasi?.[field]),
      })),
    [dashboard]
  );

  const bedahTotal = num(dashboard?.Bedah?.total_operasi);

  const bedahRows = useMemo(
    () =>
      BEDAH_CONFIG.map(({ field, title, tone }) => ({
        id: field,
        title,
        tone,
        total: num(dashboard?.Bedah?.[field]),
      })),
    [dashboard]
  );

  const poliRows = useMemo(
    () =>
      POLI_CONFIG.map(({ key, title, field }) => ({
        id: key,
        title,
        total: num(dashboard?.[key]?.[`total_${field}`]),
      })),
    [dashboard]
  );

  const poliMax = useMemo(() => Math.max(0, ...poliRows.map((p) => p.total)), [poliRows]);

  const poliGrandTotal = useMemo(
    () => poliRows.reduce((sum, p) => sum + p.total, 0),
    [poliRows]
  );

  const poliActiveCount = useMemo(
    () => poliRows.filter((p) => p.total > 0).length,
    [poliRows]
  );

  // Array.sort stabil: total sama tetap mengikuti urutan POLI_CONFIG.
  const poliSorted = useMemo(
    () => (poliSort === "terbanyak" ? [...poliRows].sort((a, b) => b.total - a.total) : poliRows),
    [poliRows, poliSort]
  );

  /* ---------- loading skeleton ---------- */

  if (loading && !dashboard) {
    return (
      <div className="dashboard-page" aria-busy="true">
        <div className="ds-topbar">
          <div>
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-subtitle" />
          </div>
        </div>

        <div className="skeleton ds-skeleton-summary" />
        <div className="skeleton ds-skeleton-table" />
      </div>
    );
  }

  /* ---------- main render ---------- */

  return (
    <div className="dashboard-page">
      {!connected && (
        <div className="connection-error" role="status">
          <span className="dot" />
          <span>{error}. Data yang tampil adalah data terakhir yang berhasil dimuat.</span>
        </div>
      )}

      {/* ===== TOP BAR ===== */}
      <header className="ds-topbar">
        <div>
          <h1>RSU. Tumpaan Medical Center</h1>
          <p className="ds-topbar-sub">Monitoring operasional harian</p>
        </div>

        <div className="ds-sync">
          <div className="ds-date">
            <label htmlFor="filter-tanggal">Tanggal</label>
            <input
              id="filter-tanggal"
              type="date"
              value={tanggal || todayISO()}
              max={todayISO()}
              onChange={handleTanggalChange}
            />
            {tanggal && (
              <button type="button" className="ds-date-reset" onClick={() => setTanggal("")}>
                Hari ini
              </button>
            )}
          </div>

          <span className={`ds-live ${connected ? "is-on" : "is-off"}`}>
            {connected ? "Terhubung" : "Terputus"}
          </span>

          <div className="ds-sync-time">
            <span>Sinkronisasi terakhir</span>
            <strong>{formatSyncTime(lastUpdate)}</strong>
          </div>

          <button
            type="button"
            className={`ds-refresh ${fetching ? "is-loading" : ""}`}
            onClick={fetchDashboard}
            disabled={fetching}
            aria-label="Muat ulang data dashboard"
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </header>

      {/* ===== ANTRIAN ALERT ===== */}
      {alertMessages.length > 0 && (
        <section className="dashboard-section">
          <SectionHead
            title="Peringatan antrian"
            description="Poli dengan jumlah pasien menunggu yang perlu diperhatikan."
            aside={<span className="alert-count">{alertMessages.length} peringatan</span>}
          />

          <div className="ds-alerts">
            {alertMessages.map((message, index) => (
              <div className="ds-alert" key={`${message}-${index}`} role="alert">
                <AlertTriangle size={16} aria-hidden="true" />
                <p>{message}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ===== RINGKASAN PASIEN ===== */}
      <section className="dashboard-section">
        <SectionHead title="Ringkasan pasien" description={`Data kunjungan ${periode}.`} />

        <div className="ds-summary">
          <div className="ds-summary-col ds-total">
            <span className="ds-label">Total pasien</span>
            <strong className="ds-big">{formatNumber(pasien.total)}</strong>

            <SplitBar a={pasien.lama} b={pasien.baru} label="Perbandingan pasien lama dan baru" />

            <dl className="ds-legend">
              <div>
                <dt><i className="ds-key ds-key-a" />Pasien lama</dt>
                <dd>{formatNumber(pasien.lama)}</dd>
              </div>
              <div>
                <dt><i className="ds-key ds-key-b" />Pasien baru</dt>
                <dd>{formatNumber(pasien.baru)}</dd>
              </div>
            </dl>
          </div>

          <div className="ds-summary-col">
            <h3 className="ds-col-title">Layanan</h3>
            <dl className="ds-list">
              <StatRow label="Rawat jalan" value={layanan.ralan} />
              <StatRow label="Rawat inap" value={layanan.ranap} />
              <StatRow label="IGD" value={layanan.igd} tone="red" />
              <StatRow label="Gawat darurat" value={layanan.gawat} tone="red" />
            </dl>
          </div>

          <div className="ds-summary-col">
            <h3 className="ds-col-title">Pembayaran</h3>
            <dl className="ds-list">
              <StatRow label="Sudah bayar" value={pasien.bayar} tone="teal" />
              <StatRow label="Belum bayar" value={pasien.belumBayar} tone="amber" />
            </dl>

            <div className="ds-paid">
              <SplitBar
                a={pasien.bayar}
                b={pasien.belumBayar}
                label="Perbandingan pasien sudah dan belum bayar"
              />
              <span>{toPercent(pasien.bayar, pasien.bayar + pasien.belumBayar)}% sudah membayar</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATUS PEMERIKSAAN + LABORATORIUM (berdampingan) ===== */}
      <div className="ds-grid-2">
        <section className="dashboard-section">
          <SectionHead title="Status pemeriksaan" description={`Posisi pasien ${periode}.`} />

          <BarTable
            labelHead="Status"
            valueHead="Pasien"
            rows={statusRows}
            barBase={pasien.total}
            shareBase={pasien.total}
          />
        </section>

        <section className="dashboard-section">
          <SectionHead title="Laboratorium" description={`Pemeriksaan ${periode} per laboratorium.`} />

          <BarTable
            labelHead="Laboratorium"
            valueHead="Jumlah"
            rows={labRows}
            barBase={labMax}
          />
        </section>
      </div>

      {/* ===== FARMASI + BEDAH (berdampingan) ===== */}
      <div className="ds-grid-2">
        <section className="dashboard-section">
          <SectionHead
            title="Farmasi"
            description={`Total ${formatNumber(farmasiTotal)} resep ${periode}.`}
          />

          <BarTable
            labelHead="Layanan"
            valueHead="Resep"
            rows={farmasiRows}
            barBase={farmasiTotal}
            shareBase={farmasiTotal}
          />
        </section>

        <section className="dashboard-section">
          <SectionHead
            title="Bedah"
            description={`Total ${formatNumber(bedahTotal)} operasi ${periode}.`}
          />

          <BarTable
            labelHead="Status operasi"
            valueHead="Operasi"
            rows={bedahRows}
            barBase={bedahTotal}
            shareBase={bedahTotal}
          />
        </section>
      </div>

      {/* ===== PENDAPATAN ===== */}
      <section className="dashboard-section">
        <SectionHead title="Pendapatan hari ini" />

        <div className="pendapatan-dashboard-grid section-panel">
          <PendapatanHarianCard tanggal={tanggal} />
        </div>
      </section>

      {/* ===== TREN ===== */}
      <section className="dashboard-section">
        <SectionHead title="Tren kunjungan" />

        <div className="chart-panel">
          <Chart tanggal={tanggal} />
        </div>
      </section>

      {/* ===== POLIKLINIK ===== */}
      <section className="dashboard-section">
        <SectionHead
          title="Poliklinik"
          description={`${poliActiveCount} dari ${poliRows.length} poli ada kunjungan · total ${formatNumber(poliGrandTotal)} kunjungan ${periode}.`}
          aside={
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
          }
        />

        <BarTable
          labelHead="Poliklinik"
          valueHead="Kunjungan"
          rows={poliSorted}
          barBase={poliMax}
          shareBase={poliGrandTotal}
        />
      </section>
    </div>
  );
}
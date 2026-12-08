import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, TriangleAlert } from "lucide-react";

import axiosInstance from "../utils/axiosInstance";
import "../styles/Obat.css";
// import ExportStockOpname from "./ExportStockOpname";
import ExportStockOpnameApotek from "./ExportOpnameApotek";
import ExportStockOpnameApotekGudang from "./ExportOpnameApotekGudang";

/* ==========================================
   KONSTANTA
========================================== */

const ENDPOINT = "api/farmasi/obat";
const REFRESH_MS = 60_000;
const BATAS_KRITIS = 30; // sisa stok ≤ angka ini dianggap kritis
const BATAS_EXPIRED_MENDESAK = 30; // sisa hari ≤ angka ini ditandai merah
const POLA_STOK = /^Stok obat (.+) tersisa (\d+(?:\.\d+)?)\./;
const PESAN_ERROR =
  "Data farmasi tidak dapat dimuat. Periksa koneksi, lalu coba lagi.";

/* ==========================================
   HELPER (fungsi murni)
========================================== */

const angkaFmt = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });

const tanggalFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const waktuFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

const formatAngka = (n) => angkaFmt.format(Number(n));
const formatTanggal = (iso) => tanggalFmt.format(new Date(iso));
const formatWaktu = (date) => waktuFmt.format(date);

const hariTersisa = (iso) =>
  Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000);

const labelHari = (hari) => {
  if (hari > 0) return `${hari} hari lagi`;
  if (hari === 0) return "Hari ini";
  return `Lewat ${Math.abs(hari)} hari`;
};

const cocok = (teks, kata) => teks.toLowerCase().includes(kata);

/* "Stok obat X tersisa 15. Segera lakukan pengecekan!" → { nama, sisa } */
function parseStok(pesan) {
  const m = POLA_STOK.exec(pesan);
  return m
    ? { nama: m[1].trim(), sisa: Number(m[2]) }
    : { nama: pesan, sisa: null };
}

const isKritis = (sisa) => sisa !== null && sisa <= BATAS_KRITIS;

/* ==========================================
   HOOK DATA — ambil, polling, refresh manual
========================================== */

function useFarmasiObat() {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: "",
    updatedAt: null,
  });
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (signal) => {
    try {
      const res = await axiosInstance.get(ENDPOINT, { signal });
      setState({
        data: res.data?.data ?? null,
        loading: false,
        error: "",
        updatedAt: new Date(),
      });
    } catch (err) {
      if (err?.code === "ERR_CANCELED") return;

      // Data lama tetap ditampilkan; hanya status error yang berubah
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err?.response?.data?.message || PESAN_ERROR,
      }));
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    load(controller.signal);
    const timer = setInterval(() => load(controller.signal), REFRESH_MS);

    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [load]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  return { ...state, refreshing, refresh };
}

/* ==========================================
   KOMPONEN KECIL
========================================== */

function Topbar({ error, updatedAt, busy, onRefresh }) {
  return (
    <header className="fm-topbar">
      <div>
        <h1>Farmasi</h1>
        <p className="fm-topbar-sub">Pantau stok obat dan masa kedaluwarsa</p>
      </div>

      <div className="fm-topbar-sync">
        <span
          className={`fm-topbar-live ${error ? "is-off" : "is-on"}`}
          role="status"
        >
          {error ? "Terputus" : "Live"}
        </span>

        <div className="fm-topbar-time">
          <span>Pembaruan terakhir</span>
          <strong>{updatedAt ? formatWaktu(updatedAt) : "-"}</strong>
        </div>

        <button
          type="button"
          className="fm-topbar-refresh"
          onClick={onRefresh}
          disabled={busy}
          data-busy={busy}
          aria-label="Muat ulang data farmasi"
          title="Muat ulang"
        >
          <RefreshCw aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

function Stat({ tone, label, value, loading }) {
  return (
    <div className={`fm__stat fm__stat--${tone}`}>
      <dt>{label}</dt>
      <dd>{loading ? "-" : formatAngka(value)}</dd>
    </div>
  );
}

function Group({ title, count, emptyText, children }) {
  return (
    <div className="fm__group">
      <h3 className="fm__group-title">
        {title}
        <span className="fm__badge">{count}</span>
      </h3>

      {count === 0 ? <p className="fm__empty">{emptyText}</p> : children}
    </div>
  );
}

function ExpiredCard({ obat }) {
  const hari = hariTersisa(obat.tanggal_expired);
  const tone = hari <= BATAS_EXPIRED_MENDESAK ? "red" : "amber";

  return (
    <article className="fm-card">
      <div className="fm-card__top">
        <div className="fm-card__name">
          <strong title={obat.nama_obat}>{obat.nama_obat}</strong>
          <span>{obat.kode_obat}</span>
        </div>

        <span className="fm-card__total">
          <b>{formatAngka(obat.stok)}</b>
          <small>stok</small>
        </span>
      </div>

      <div className="fm-card__foot">
        <span>Expired {formatTanggal(obat.tanggal_expired)}</span>
        <span className={`fm-tag fm-tag--${tone}`}>{labelHari(hari)}</span>
      </div>
    </article>
  );
}

function StokItem({ obat }) {
  const kritis = isKritis(obat.sisa);

  return (
    <li className={`fm-item${kritis ? " is-kritis" : ""}`}>
      <span className="fm-item__nama" title={obat.nama}>
        {obat.nama}
      </span>

      <span className="fm-item__end">
        {kritis && <span className="fm-tag fm-tag--red">Kritis</span>}
        <span className="fm-item__sisa">
          {obat.sisa === null ? "-" : formatAngka(obat.sisa)}
        </span>
      </span>
    </li>
  );
}

/* ==========================================
   HALAMAN
========================================== */

export default function Obat() {
  const { data, loading, refreshing, error, updatedAt, refresh } =
    useFarmasiObat();
  const [query, setQuery] = useState("");

  const stokRendah = useMemo(
    () =>
      (data?.obat?.peringatan_stok ?? [])
        .map(parseStok)
        .sort((a, b) => (a.sisa ?? Infinity) - (b.sisa ?? Infinity)),
    [data]
  );
  const nearExpired = data?.peringatan_expired?.peringatan ?? [];

  const kata = query.trim().toLowerCase();
  const stokTampil = kata
    ? stokRendah.filter((o) => cocok(o.nama, kata))
    : stokRendah;
  const expiredTampil = kata
    ? nearExpired.filter((o) => cocok(o.nama_obat, kata))
    : nearExpired;

  const totalObat = data?.obat?.total_obat ?? 0;
  const totalRendah = data?.obat?.total_stok_rendah ?? 0;
  const totalExpired = data?.peringatan_expired?.total_obat_near_expired ?? 0;
  const totalAman = Math.max(totalObat - totalRendah, 0);
  const jumlahKritis = stokRendah.filter((o) => isKritis(o.sisa)).length;

  const persen = (n) => (totalObat > 0 ? (n / totalObat) * 100 : 0);

  return (
    <div className="fm-page">
      <Topbar
        error={error}
        updatedAt={updatedAt}
        busy={refreshing || loading}
        onRefresh={refresh}
      />

      <section className="fm" aria-label="Ringkasan stok farmasi">
        <div className="fm__head">
          <h2 className="fm__title">Stok &amp; kedaluwarsa obat</h2>

          <div className="fm__actions">
            <label className="fm__search">
              <Search aria-hidden="true" />
              <span className="fm__sr">Cari nama obat</span>
              <input
                type="search"
                placeholder="Cari nama obat"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>

            {/* <ExportStockOpname /> */}
            <ExportStockOpnameApotek />
            <ExportStockOpnameApotekGudang />
          </div>
        </div>

        {error && (
          <div className="fm__error" role="alert">
            <TriangleAlert aria-hidden="true" />
            <span>{error}</span>
            <button type="button" onClick={refresh}>
              Coba lagi
            </button>
          </div>
        )}

        {jumlahKritis > 0 && (
          <div className="fm__alert" role="status">
            <TriangleAlert aria-hidden="true" />
            <span>
              {jumlahKritis} obat hampir habis (sisa {BATAS_KRITIS} atau
              kurang). Segera lakukan pengecekan.
            </span>
          </div>
        )}

        <div className="fm__overview">
          <dl className="fm__stats">
            <Stat tone="total" label="Total obat" value={totalObat} loading={loading} />
            <Stat tone="rendah" label="Stok rendah" value={totalRendah} loading={loading} />
            <Stat tone="expired" label="Mendekati expired" value={totalExpired} loading={loading} />
            <Stat tone="aman" label="Stok aman" value={totalAman} loading={loading} />
          </dl>

          <div
            className="fm__meter"
            role="img"
            aria-label={`${formatAngka(totalRendah)} dari ${formatAngka(totalObat)} obat berstok rendah`}
          >
            <span className="fm__meter-rendah" style={{ width: `${persen(totalRendah)}%` }} />
            <span className="fm__meter-aman" style={{ width: `${persen(totalAman)}%` }} />
          </div>

          <p className="fm__meter-note">
            {loading
              ? "Memuat data..."
              : `${persen(totalRendah).toFixed(1)}% obat berstok rendah`}
          </p>
        </div>

        {loading ? (
          <div className="fm-cards" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="fm-card fm-card--skeleton" />
            ))}
          </div>
        ) : (
          <>
            <Group
              title="Mendekati expired"
              count={expiredTampil.length}
              emptyText={
                kata
                  ? "Tidak ada obat expired yang cocok."
                  : "Tidak ada obat yang mendekati expired."
              }
            >
              <div className="fm-cards">
                {expiredTampil.map((o) => (
                  <ExpiredCard key={`${o.kode_obat}-${o.tanggal_expired}`} obat={o} />
                ))}
              </div>
            </Group>

            <Group
              title="Stok rendah"
              count={stokTampil.length}
              emptyText={
                kata
                  ? "Tidak ada obat yang cocok dengan pencarian."
                  : "Semua stok obat aman."
              }
            >
              <ul className="fm-list">
                {stokTampil.map((o) => (
                  <StokItem key={`${o.nama}-${o.sisa}`} obat={o} />
                ))}
              </ul>
            </Group>
          </>
        )}
      </section>
    </div>
  );
}
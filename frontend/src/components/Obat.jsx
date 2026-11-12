import { useCallback, useEffect, useMemo, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/Obat.css";

const REFRESH_MS = 60000;
const BATAS_KRITIS = 30;
const POLA_STOK = /^Stok obat (.+) tersisa (\d+(?:\.\d+)?)\./;

/* "Stok obat X tersisa 15. Segera lakukan pengecekan!" -> { nama, sisa } */
function parseStok(pesan) {
  const m = POLA_STOK.exec(pesan);
  return m
    ? { nama: m[1].trim(), sisa: Number(m[2]) }
    : { nama: pesan, sisa: null };
}

const formatAngka = (n) =>
  Number(n).toLocaleString("id-ID", { maximumFractionDigits: 2 });

const formatTanggal = (iso) =>
  new Date(iso).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });

const formatWaktu = (date) =>
  date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

const hariTersisa = (iso) =>
  Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000);

const IconRefresh = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
    <path d="M21 3v6h-6" />
  </svg>
);

const IconSearch = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const IconAlert = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
    <path d="M12 9v4M12 17h.01" />
  </svg>
);

export default function Obat() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);
  const [query, setQuery] = useState("");

  const fetchData = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    try {
      const res = await axiosInstance.get("api/farmasi/obat");
      setData(res.data?.data ?? null);
      setUpdatedAt(new Date());
      setError("");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Data farmasi tidak dapat dimuat. Periksa koneksi, lalu coba lagi."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
// eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
    const timer = setInterval(() => fetchData(), REFRESH_MS);
    return () => clearInterval(timer);
  }, [fetchData]);

  const stokRendah = useMemo(() => {
    const list = (data?.obat?.peringatan_stok ?? []).map(parseStok);
    return list.sort((a, b) => (a.sisa ?? Infinity) - (b.sisa ?? Infinity));
  }, [data]);

  const nearExpired = data?.peringatan_expired?.peringatan ?? [];

  const q = query.trim().toLowerCase();
  const stokTampil = q
    ? stokRendah.filter((o) => o.nama.toLowerCase().includes(q))
    : stokRendah;
  const expiredTampil = q
    ? nearExpired.filter((o) => o.nama_obat.toLowerCase().includes(q))
    : nearExpired;

  const totalObat = data?.obat?.total_obat ?? 0;
  const totalRendah = data?.obat?.total_stok_rendah ?? 0;
  const totalExpired = data?.peringatan_expired?.total_obat_near_expired ?? 0;
  const totalAman = Math.max(totalObat - totalRendah, 0);
  const jumlahKritis = stokRendah.filter(
    (o) => o.sisa !== null && o.sisa <= BATAS_KRITIS
  ).length;

  const persen = (n) => (totalObat > 0 ? (n / totalObat) * 100 : 0);

  return (
    <>
      <header className="fm-topbar">
        <div>
          <h1>Farmasi</h1>
          <p className="fm-topbar-sub">Pantau stok obat dan masa kedaluwarsa</p>
        </div>

        <div className="fm-topbar-sync">
          <span className={`fm-topbar-live ${error ? "is-off" : "is-on"}`}>
            {error ? "Terputus" : "Live"}
          </span>

          <div className="fm-topbar-time">
            <span>Pembaruan terakhir</span>
            <strong>{updatedAt ? formatWaktu(updatedAt) : "-"}</strong>
          </div>

          <button
            type="button"
            className="fm-topbar-refresh"
            onClick={() => fetchData(true)}
            disabled={refreshing || loading}
            data-busy={refreshing}
            aria-label="Muat ulang data farmasi"
            title="Muat ulang"
          >
            <IconRefresh />
          </button>
        </div>
      </header>

      <section className="fm" aria-label="Ringkasan stok farmasi">
        <div className="fm__head">
          <h2 className="fm__title">Stok &amp; kedaluwarsa obat</h2>

          <div className="fm__tools">
            <label className="fm__search">
              <IconSearch />
              <span className="fm__sr">Cari nama obat</span>
              <input
                type="search"
                placeholder="Cari nama obat"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
        </div>

        {error && (
          <div className="fm__error" role="alert">
            <IconAlert />
            <span>{error}</span>
            <button type="button" onClick={() => fetchData(true)}>
              Coba lagi
            </button>
          </div>
        )}

        {jumlahKritis > 0 && (
          <ul className="fm__alert">
            <li>
              <IconAlert />
              {jumlahKritis} obat hampir habis (sisa {BATAS_KRITIS} atau
              kurang). Segera lakukan pengecekan.
            </li>
          </ul>
        )}

        <div className="fm__overview">
          <dl className="fm__stats">
            <div className="fm__stat fm__stat--total">
              <dt>Total obat</dt>
              <dd>{loading ? "-" : formatAngka(totalObat)}</dd>
            </div>
            <div className="fm__stat fm__stat--rendah">
              <dt>Stok rendah</dt>
              <dd>{loading ? "-" : formatAngka(totalRendah)}</dd>
            </div>
            <div className="fm__stat fm__stat--expired">
              <dt>Mendekati expired</dt>
              <dd>{loading ? "-" : formatAngka(totalExpired)}</dd>
            </div>
            <div className="fm__stat fm__stat--aman">
              <dt>Stok aman</dt>
              <dd>{loading ? "-" : formatAngka(totalAman)}</dd>
            </div>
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
          <div className="fm-cards">
            {[0, 1, 2].map((i) => (
              <div key={i} className="fm-card fm-card--skeleton" />
            ))}
          </div>
        ) : (
          <>
            <div className="fm__group">
              <h3 className="fm__group-title">
                Mendekati expired
                <span className="fm__badge">{expiredTampil.length}</span>
              </h3>

              {expiredTampil.length === 0 ? (
                <p className="fm__empty">
                  {q ? "Tidak ada obat expired yang cocok." : "Tidak ada obat yang mendekati expired."}
                </p>
              ) : (
                <div className="fm-cards">
                  {expiredTampil.map((o) => {
                    const hari = hariTersisa(o.tanggal_expired);
                    return (
                      <article key={o.kode_obat} className="fm-card">
                        <div className="fm-card__top">
                          <div className="fm-card__name">
                            <strong title={o.nama_obat}>{o.nama_obat}</strong>
                            <span>{o.kode_obat}</span>
                          </div>
                          <span className="fm-card__total">{formatAngka(o.stok)}</span>
                        </div>
                        <div className="fm-card__foot">
                          <span>Expired {formatTanggal(o.tanggal_expired)}</span>
                          <span className="fm-tag fm-tag--red">
                            {hari > 0 ? `${hari} hari lagi` : hari === 0 ? "Hari ini" : `Lewat ${Math.abs(hari)} hari`}
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="fm__group">
              <h3 className="fm__group-title">
                Stok rendah
                <span className="fm__badge">{stokTampil.length}</span>
              </h3>

              {stokTampil.length === 0 ? (
                <p className="fm__empty">
                  {q ? "Tidak ada obat yang cocok dengan pencarian." : "Semua stok obat aman."}
                </p>
              ) : (
                <ul className="fm-list">
                  {stokTampil.map((o) => {
                    const kritis = o.sisa !== null && o.sisa <= BATAS_KRITIS;
                    return (
                      <li key={o.nama} className={`fm-item${kritis ? " is-kritis" : ""}`}>
                        <span className="fm-item__nama" title={o.nama}>{o.nama}</span>
                        <span className="fm-item__sisa">
                          {o.sisa === null ? "-" : formatAngka(o.sisa)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </>
        )}
      </section>
    </>
  );
}
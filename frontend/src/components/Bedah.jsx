import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, TriangleAlert } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/Bedah.css";

// YYYY-MM-DD memakai waktu lokal (bukan UTC) agar tidak bergeser sehari
const hariIni = () => {
  const d = new Date();
  const bulan = String(d.getMonth() + 1).padStart(2, "0");
  const hari = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${bulan}-${hari}`;
};

const formatTanggal = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const formatJam = (date) =>
  date
    ? date.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "-";

const inisial = (nama = "") =>
  nama
    .replace(/^dr\.?\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0])
    .join("")
    .toUpperCase();

const persen = (bagian, total) => (total > 0 ? (bagian / total) * 100 : 0);

function KartuRuangOK({ item }) {
  const total = item.total_operasi || 0;

  return (
    <li className="bd-card">
      <div className="bd-card__top">
        <span className="bd-badge" aria-label={`Ruang ${item.kode_ruang_ok}`}>
          {item.kode_ruang_ok}
        </span>
        <div className="bd-card__name">
          <strong title={item.nama_dokter}>{item.nama_dokter}</strong>
          <span>Ruang OK {item.kode_ruang_ok}</span>
        </div>
        <span className="bd-card__total">{total}</span>
      </div>

      {/* Segmen: menunggu / sedang operasi / selesai */}
      <div className="bd-bar" aria-hidden="true">
        <span
          className="bd-bar__menunggu"
          style={{ width: `${persen(item.proses_menunggu, total)}%` }}
        />
        <span
          className="bd-bar__operasi"
          style={{ width: `${persen(item.proses_operasi, total)}%` }}
        />
        <span
          className="bd-bar__selesai"
          style={{ width: `${persen(item.proses_selesai, total)}%` }}
        />
      </div>

      <div className="bd-card__foot">
        <span className="bd-count bd-count--menunggu">
          <strong>{item.proses_menunggu}</strong>menunggu
        </span>
        <span className="bd-count bd-count--operasi">
          <strong>{item.proses_operasi}</strong>operasi
        </span>
        <span className="bd-count bd-count--selesai">
          <strong>{item.proses_selesai}</strong>selesai
        </span>
      </div>
    </li>
  );
}

export default function Bedah() {
  const [tanggal, setTanggal] = useState(hariIni());
  const [keyword, setKeyword] = useState("");
  const [reload, setReload] = useState(0);

  const [ringkasan, setRingkasan] = useState([]);
  const [alertHariIni, setAlertHariIni] = useState([]);
  const [antrean, setAntrean] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [terakhir, setTerakhir] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const ambilData = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await axiosInstance.get("/api/bedah", {
          params: { tanggal },
          signal: controller.signal,
        });

        const data = response.data?.data;
        setRingkasan(data?.bedah?.ringkasan_bedah_hari_ini ?? []);
        setAlertHariIni(data?.bedah?.alert_message_hari_ini ?? []);
        setAntrean(data?.alert_message?.message ?? []);
        setTerakhir(new Date());
      } catch (err) {
        // Abaikan request yang dibatalkan (ganti tanggal / unmount)
        if (err.name === "CanceledError" || err.code === "ERR_CANCELED") return;
        setError(
          err.response?.data?.message ||
            "Data bedah tidak dapat dimuat. Periksa koneksi lalu coba lagi."
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    ambilData();
    return () => controller.abort();
  }, [tanggal, reload]);

  const q = keyword.trim().toLowerCase();

  const ringkasanTampil = useMemo(
    () =>
      ringkasan.filter(
        (r) =>
          !q ||
          r.nama_dokter.toLowerCase().includes(q) ||
          r.kode_ruang_ok.toLowerCase().includes(q)
      ),
    [ringkasan, q]
  );

  const antreanTampil = useMemo(
    () =>
      antrean.filter(
        (p) =>
          !q ||
          p.nama_dokter.toLowerCase().includes(q) ||
          p.kode_ruang_ok.toLowerCase().includes(q) ||
          p.nomor_rawat.toLowerCase().includes(q)
      ),
    [antrean, q]
  );

  const total = ringkasan.reduce((n, r) => n + r.total_operasi, 0);
  const menunggu = ringkasan.reduce((n, r) => n + r.proses_menunggu, 0);
  const operasi = ringkasan.reduce((n, r) => n + r.proses_operasi, 0);
  const selesai = ringkasan.reduce((n, r) => n + r.proses_selesai, 0);

  const tampilkanSkeleton = loading && ringkasan.length === 0;

  return (
    <>
      {/* ---------- Top bar ---------- */}
      <header className="bd-topbar">
        <div>
          <h1>Jadwal Bedah</h1>
          <p className="bd-topbar-sub">{formatTanggal(tanggal)}</p>
        </div>

        <div className="bd-topbar-sync">
          <span className={`bd-topbar-live ${error ? "is-off" : "is-on"}`}>
            {error ? "Terputus" : "Terhubung"}
          </span>

          <div className="bd-topbar-time">
            <span>Pembaruan terakhir</span>
            <strong>{formatJam(terakhir)}</strong>
          </div>

          <button
            type="button"
            className="bd-topbar-refresh"
            onClick={() => setReload((n) => n + 1)}
            disabled={loading}
            data-busy={loading}
            aria-label="Muat ulang data bedah"
            title="Muat ulang"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </header>

      {/* ---------- Panel utama ---------- */}
      <section className="bd" aria-labelledby="bd-title">
        <div className="bd__head">
          <h2 className="bd__title" id="bd-title">
            Ruang operasi
          </h2>

          <div className="bd__tools">
            <label className="bd__search">
              <Search size={15} />
              <span className="bd__sr">Cari dokter, ruang OK, atau nomor rawat</span>
              <input
                type="search"
                placeholder="Cari dokter / ruang OK"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </label>

            <label className="bd__date">
              <span className="bd__sr">Tanggal operasi</span>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => e.target.value && setTanggal(e.target.value)}
              />
            </label>
          </div>
        </div>

        {error && (
          <div className="bd__error" role="alert">
            <TriangleAlert size={16} />
            <span>{error}</span>
            <button type="button" onClick={() => setReload((n) => n + 1)}>
              <RefreshCw size={13} />
              Coba lagi
            </button>
          </div>
        )}

        {alertHariIni.length > 0 && (
          <ul className="bd__alert" role="status">
            {alertHariIni.map((msg, i) => (
              <li key={i}>
                <TriangleAlert size={15} />
                {msg}
              </li>
            ))}
          </ul>
        )}

        {/* Ringkasan */}
        <div className="bd__overview">
          <dl className="bd__stats">
            <div className="bd__stat bd__stat--total">
              <dt>Total operasi</dt>
              <dd>{total}</dd>
            </div>
            <div className="bd__stat bd__stat--menunggu">
              <dt>Menunggu</dt>
              <dd>{menunggu}</dd>
            </div>
            <div className="bd__stat bd__stat--operasi">
              <dt>Sedang operasi</dt>
              <dd>{operasi}</dd>
            </div>
            <div className="bd__stat bd__stat--selesai">
              <dt>Selesai</dt>
              <dd>{selesai}</dd>
            </div>
          </dl>

          <div className="bd__meter" aria-hidden="true">
            <span
              className="bd__meter-menunggu"
              style={{ width: `${persen(menunggu, total)}%` }}
            />
            <span
              className="bd__meter-operasi"
              style={{ width: `${persen(operasi, total)}%` }}
            />
            <span
              className="bd__meter-selesai"
              style={{ width: `${persen(selesai, total)}%` }}
            />
          </div>
          <p className="bd__meter-note">
            {total} operasi di {ringkasan.length} ruang OK
          </p>
        </div>

        {/* Kartu ruang OK */}
        <div className="bd__group">
          <h3 className="bd__group-title">
            Per ruang OK
            <span className="bd__badge">{ringkasanTampil.length}</span>
          </h3>

          {tampilkanSkeleton ? (
            <ul className="bd-cards" aria-busy="true">
              <li className="bd-card bd-card--skeleton" />
              <li className="bd-card bd-card--skeleton" />
            </ul>
          ) : ringkasanTampil.length === 0 ? (
            <p className="bd__empty">
              {q
                ? "Tidak ada ruang OK yang cocok dengan pencarian."
                : "Tidak ada jadwal operasi pada tanggal ini."}
            </p>
          ) : (
            <ul className="bd-cards">
              {ringkasanTampil.map((item) => (
                <KartuRuangOK
                  key={`${item.kode_ruang_ok}-${item.nama_dokter}`}
                  item={item}
                />
              ))}
            </ul>
          )}
        </div>

        {/* Pasien menunggu */}
        {!tampilkanSkeleton && antreanTampil.length > 0 && (
          <div className="bd__group">
            <h3 className="bd__group-title">
              Pasien menunggu operasi
              <span className="bd__badge">{antreanTampil.length}</span>
            </h3>

            <ul className="bd-chips">
              {antreanTampil.map((p) => (
                <li key={p.nomor_rawat} className="bd-chip">
                  <span className="bd-chip__mono">{inisial(p.nama_dokter)}</span>
                  <span className="bd-chip__nomor">{p.nomor_rawat}</span>
                  <span className="bd-chip__info">
                    {p.nama_dokter} · OK {p.kode_ruang_ok}
                  </span>
                  <span className="bd-chip__status">{p.pasien_menunggu}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
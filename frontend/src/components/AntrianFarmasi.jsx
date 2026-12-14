import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/AntrianFarmasi.css";

const ENDPOINT = "/api/antrian/farmasi";
const INTERVAL_MS = 1000;

function formatJam(date) {
  return date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function AntrianFarmasi() {
  const [daftar, setDaftar] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [gagal, setGagal] = useState(false);
  const [diperbarui, setDiperbarui] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let timer;

    async function ambilData() {
      try {
        const res = await axiosInstance.get(ENDPOINT, {
          signal: controller.signal,
        });
        const urut = [...res.data.data].sort((a, b) => a.loket - b.loket);

        setDaftar(urut);
        setGagal(false);
        setDiperbarui(new Date());
      } catch (err) {
        if (err.code === "ERR_CANCELED") return;
        setGagal(true);
      } finally {
        setMemuat(false);
      }

      // jadwalkan request berikutnya hanya setelah yang ini selesai
      if (!controller.signal.aborted) {
        timer = setTimeout(ambilData, INTERVAL_MS);
      }
    }

    ambilData();

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="antrian" aria-labelledby="antrian-judul">
      <header className="antrian__kepala">
        <h1 id="antrian-judul" className="antrian__judul">
          Antrian Farmasi
        </h1>
        <p className="antrian__sub">RSU Tumpaan Medical Center</p>
      </header>

      {gagal && (
        <p className="antrian__peringatan" role="alert">
          Koneksi ke server terputus. Menampilkan data terakhir yang diterima.
        </p>
      )}

      {memuat ? (
        <p className="antrian__info">Memuat data antrian…</p>
      ) : daftar.length === 0 ? (
        <p className="antrian__info">Belum ada antrian yang dipanggil.</p>
      ) : (
        <ul className="antrian__daftar" aria-live="polite">
          {daftar.map((item) => (
            <li key={item.loket} className="loket">
              <span className="loket__nama">Loket {item.loket}</span>
              <span className="loket__label">Sedang dipanggil</span>
              {/* key = nomor, jadi animasi hanya jalan saat nomor berganti */}
              <span key={item.antrian} className="loket__nomor">
                {item.antrian}
              </span>
            </li>
          ))}
        </ul>
      )}

      {diperbarui && (
        <footer className="antrian__kaki">
          Diperbarui pukul {formatJam(diperbarui)}
        </footer>
      )}
    </section>
  );
}
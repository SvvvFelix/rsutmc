import { useEffect, useId } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, LayoutDashboard } from "lucide-react";

import "../styles/NotFound.css";

const EKG_PATH =
  "M0 20 H52 L60 20 L66 12 L74 34 L83 3 L92 20 H108 Q114 13 120 20 H200";

export default function NotFound() {
  const gradientId = useId();
  const navigate = useNavigate();
  const { pathname, search, key } = useLocation();

  // "default" = halaman pertama yang dibuka (tidak ada riwayat di aplikasi),
  // jadi tombol kembali disembunyikan agar tidak keluar dari situs.
  const canGoBack = key !== "default";
  const attemptedPath = `${pathname}${search}`;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "404 · Halaman Tidak Ditemukan";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="notfound">
      <div className="notfound__card">
        <div className="notfound__badge">
          <span className="notfound__badge-dot" aria-hidden="true" />
          SIMRS Monitoring
        </div>

        <div className="notfound__ekg" aria-hidden="true">
          <svg viewBox="0 0 200 40" preserveAspectRatio="none" focusable="false">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#14b8a6" stopOpacity="0" />
                <stop offset="0.3" stopColor="#2dd4bf" />
                <stop offset="0.7" stopColor="#5eead4" />
                <stop offset="1" stopColor="#14b8a6" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path className="notfound__ekg-track" d={EKG_PATH} />
            <path
              className="notfound__ekg-line"
              d={EKG_PATH}
              pathLength="100"
              stroke={`url(#${gradientId})`}
            />
          </svg>
        </div>

        <p className="notfound__code" aria-hidden="true">
          404
        </p>

        <h1 className="notfound__title">
          <span className="sr-only">Error 404: </span>
          Halaman Tidak Ditemukan
        </h1>

        <p className="notfound__description">
          Halaman atau menu yang Anda akses tidak tersedia pada sistem Dashboard
          Monitoring Rumah Sakit. Silakan kembali ke dashboard utama untuk
          melanjutkan aktivitas.
        </p>

        <p className="notfound__path">
          <span>Alamat</span>
          <code title={attemptedPath}>{attemptedPath}</code>
        </p>

        <div className="notfound__actions">
          <Link to="/" className="notfound__button notfound__button--primary">
            <LayoutDashboard aria-hidden="true" />
            Kembali ke Dashboard
          </Link>

          {canGoBack && (
            <button
              type="button"
              className="notfound__button notfound__button--ghost"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft aria-hidden="true" />
              Halaman Sebelumnya
            </button>
          )}
        </div>

        <footer className="notfound__footer">
          Hospital Monitoring System &middot; {new Date().getFullYear()}
        </footer>
      </div>
    </main>
  );
}
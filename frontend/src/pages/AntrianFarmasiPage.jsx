import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AntrianFarmasi from "../components/AntrianFarmasi";

const TUJUAN = "/";

const AntrianFarmasiPage = () => {
  const navigate = useNavigate();

  // Tombol Esc → kembali ke menu utama
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") navigate(TUJUAN);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate]);

  return (
    <>
      <button
        type="button"
        className="antrian-kembali"
        onClick={() => navigate(TUJUAN)}
        aria-label="Kembali ke menu utama (Esc)"
      >
        <ArrowLeft aria-hidden="true" />
        <span>Menu</span>
      </button>

      <AntrianFarmasi />
    </>
  );
};

export default AntrianFarmasiPage;
import { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/ExportStockOpname.css";

const XLSX_MIME =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

const PESAN_DEFAULT = "Gagal mengexport data stock opname";

// contoh: stock-opname-farmasi-2026-11-27.xlsx
const namaFile = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `stock-opname-farmasi-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.xlsx`;
};

export default function ExportStockOpname() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleExport = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get("/api/farmasi/opname", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(
        new Blob([response.data], { type: XLSX_MIME })
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = namaFile();
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export Stock Opname:", err);

      let pesan = PESAN_DEFAULT;
      // responseType "blob" membuat pesan error server berupa Blob
      if (err.response?.data instanceof Blob) {
        try {
          pesan = JSON.parse(await err.response.data.text()).message || pesan;
        } catch {
          /* pakai pesan default */
        }
      }
      setError(pesan);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="xso">
      <button
        type="button"
        className="xso__btn"
        onClick={handleExport}
        disabled={loading}
      >
        {loading ? (
          <LoaderCircle className="xso__spin" size={16} aria-hidden="true" />
        ) : (
          <Download size={16} aria-hidden="true" />
        )}
        {loading ? "Mengexport..." : "Export Stock Opname"}
      </button>

      {error && (
        <p className="xso__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
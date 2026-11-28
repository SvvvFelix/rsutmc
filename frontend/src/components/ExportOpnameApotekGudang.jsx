import { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/ExportStockOpname.css";

const XLSX_MIME =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

const PESAN_DEFAULT = "Gagal mengexport data stock opname";
const PESAN_JARINGAN = "Tidak dapat terhubung ke server";

// contoh: stock-opname-apotek-2026-11-28.xlsx
const buatNamaFile = (prefix) => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${prefix}-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.xlsx`;
};

// Prioritaskan nama file dari header Content-Disposition (jika ada)
const ambilNamaFile = (headers, fallback) => {
  const disposition = headers?.["content-disposition"] || "";
  const match = disposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
  if (!match) return fallback;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
};

// responseType "blob" membuat pesan error server berupa Blob, jadi perlu dibaca manual
const bacaPesanError = async (err) => {
  if (err.pesan) return err.pesan;

  if (err.response?.data instanceof Blob) {
    try {
      const body = JSON.parse(await err.response.data.text());
      return body.message || PESAN_DEFAULT;
    } catch {
      return PESAN_DEFAULT;
    }
  }

  if (!err.response) return PESAN_JARINGAN;
  return err.response.data?.message || PESAN_DEFAULT;
};

export default function ExportStockOpnameApotekGudang({
  endpoint = "/api/farmasi/opname/gudang",
  prefixFile = "stock-opname-apotek-gudang",
  label = "Export Stock Opname Apotek Gudang",
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleExport = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get(endpoint, {
        responseType: "blob",
      });

      // Jaga-jaga jika server membalas 200 tetapi isinya JSON error
      const contentType = response.headers?.["content-type"] || "";
      if (contentType.includes("application/json")) {
        let pesan = PESAN_DEFAULT;
        try {
          pesan = JSON.parse(await response.data.text()).message || pesan;
        } catch {
          /* pakai pesan default */
        }
        const e = new Error(pesan);
        e.pesan = pesan;
        throw e;
      }

      const url = window.URL.createObjectURL(
        new Blob([response.data], { type: XLSX_MIME })
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = ambilNamaFile(
        response.headers,
        buatNamaFile(prefixFile)
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export Stock Opname:", err);
      setError(await bacaPesanError(err));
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
        aria-busy={loading}
      >
        {loading ? (
          <LoaderCircle className="xso__spin" size={16} aria-hidden="true" />
        ) : (
          <Download size={16} aria-hidden="true" />
        )}
        {loading ? "Mengexport..." : label}
      </button>

      {error && (
        <p className="xso__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
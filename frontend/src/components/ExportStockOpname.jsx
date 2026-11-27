
import { useState } from "react";
import { Download } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import "../styles/ExportStockOpname.css";

export default function ExportStockOpname() {
    const [bulan, setBulan] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleExport = async () => {
        if (!bulan) {
            setError("Silahkan pilih bulan terlebih dahulu");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await axiosInstance.get(
                "/api/farmasi/opname",
                {
                    params: { bulan },
                    responseType: "blob",
                }
            );

            const blob = new Blob([response.data], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "stock-opname-farmasi.xlsx";

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);

        } catch (error) {
            console.error("Export Stock Opname:", error);
            setError("Gagal mengexport data stock opname");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="export-stock-opname">
            <div className="export-stock-opname__header">
                <h3>Export Stock Opname</h3>
                <p>
                    Download laporan stok barang berdasarkan tanggal expired.
                </p>
            </div>

            <div className="export-stock-opname__content">
                <input
                    type="month"
                    value={bulan}
                    onChange={(e) => {
                        setBulan(e.target.value);
                        setError("");
                    }}
                />

                <button
                    type="button"
                    onClick={handleExport}
                    disabled={loading || !bulan}
                >
                    <Download size={18} />

                    {loading ? "Mengexport..." : "Export Excel"}
                </button>
            </div>

            {error && (
                <p className="export-stock-opname__error">
                    {error}
                </p>
            )}
        </div>
    );
}

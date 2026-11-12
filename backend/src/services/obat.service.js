import prisma from "../config/prisma.js";
import { getExpiredRange3Month } from "../utils/dateExpiredRange3Month.js";

export class ObatService {
    async obatSummary() {
        const obatFarmasi = await prisma.$queryRaw`
            SELECT
                db.kode_brng,
                db.nama_brng,
                COALESCE(SUM(gb.stok), 0) AS stok

            FROM databarang db

            INNER JOIN gudangbarang gb
                ON db.kode_brng = gb.kode_brng

            GROUP BY
                db.kode_brng,
                db.nama_brng
            ORDER BY db.nama_brng
        `;

        const mappingObat = obatFarmasi.map((item) => ({
            kode_obat: item.kode_brng,
            nama_obat: item.nama_brng,
            stok_obat: Number(Number(item.stok ?? 0).toFixed(2)),
        }));

        const obatStokRendah = mappingObat.filter((item) => item.stok_obat > 0 && item.stok_obat < 50)
        .map((item) => `Stok obat ${item.nama_obat} tersisa ${item.stok_obat}. Segera lakukan pengecekan!`);

        return {
            total_obat: mappingObat.length,
            total_stok_rendah: obatStokRendah.length,
            peringatan_stok: obatStokRendah,
        };
    }

    async alertObatExpired() {
        const { start, end } = getExpiredRange3Month();

        const obat = await prisma.$queryRaw`
            SELECT
                db.kode_brng,
                db.nama_brng,
                db.expire,
                gb.stok

            FROM databarang db

            INNER JOIN gudangbarang gb
            ON db.kode_brng = gb.kode_brng

            WHERE db.expire >= ${start}
                AND db.expire <= ${end}
                AND gb.stok > 0
            GROUP BY db.kode_brng, db.nama_brng, db.expire, gb.stok
            ORDER BY db.expire ASC
        `;

        const alertMessage = obat.map((data) => ({
            kode_obat: data.kode_brng,
            nama_obat: data.nama_brng,
            stok: Number(Number(data.stok ?? 0).toFixed(2)),
            tanggal_expired: data.expire,
            pesan: `Obat ${data.nama_brng} mendekati expired. Harap segera diperiksa dan diretur sesuai ketentuan distributor!`,
        }));

        return {
            total_obat_near_expired: alertMessage.length,
            peringatan: alertMessage,
        };
    }

    async mainFunction() {
        const [obatSummary, alertObatExpired] = await Promise.all([
            this.obatSummary(),
            this.alertObatExpired(),
        ]);

        return {
            obat: obatSummary,
            peringatan_expired: alertObatExpired,
        };
    }
}
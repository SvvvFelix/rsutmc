import prisma from "../config/prisma.js";
import { getExpiredRange3Month } from "../utils/dateExpiredRange3Month.js";

export class ObatService {
    async obatSummary() {
        const obatFarmasi = await prisma.$queryRaw`
            SELECT
                db.kode_brng,
                db.nama_brng,
                COALESCE(SUM(o.stok), 0) AS stok
            FROM databarang db
            LEFT JOIN opname o
                ON db.kode_brng = o.kode_brng
            GROUP BY
                db.kode_brng,
                db.nama_brng
            ORDER BY db.nama_brng ASC
        `;

        const mappingObat = obatFarmasi.map((item) => ({
            kode_obat: item.kode_brng,
            nama_obat: item.nama_brng,
            stok_obat: Number(item.stok ?? 0),
        }));

        const obatStokRendah = mappingObat.filter((item) => item.stok_obat < 50)
        .map((item) => `Stok obat ${item.nama_obat} tersisa ${item.stok_obat}. Segera lakukan pengecekan!`);

        return {
            total_obat: mappingObat.length,
            total_stok_rendah: obatStokRendah.length,
            peringatan_stok: obatStokRendah,
            data: mappingObat,
        };
    }

    async alertObat() {
        const { start, end } = getExpiredRange3Month();

        const obat = await prisma.$queryRaw`
            SELECT
                db.kode_brng,
                db.nama_brng,
                db.expire,
                o.stok
            FROM databarang db
            INNER JOIN opname o
                ON db.kode_brng = o.kode_brng
            WHERE db.expire >= ${start}
                AND db.expire <= ${end}
                AND o.stok > 0
            ORDER BY db.expire ASC
        `;

        const alertMessage = obat.map((data) => ({
            kode_obat: data.kode_brng,
            nama_obat: data.nama_brng,
            stok: Number(data.stok ?? 0),
            tanggal_expired: data.expire,
            pesan: `Obat ${data.nama_brng} mendekati expired. Harap segera diperiksa dan diretur sesuai ketentuan distributor!`,
        }));

        return {
            total_obat_near_expired: alertMessage.length,
            peringatan: alertMessage,
        };
    }

    async mainFunction() {
        const [obatSummary, alertObat] = await Promise.all([
            this.obatSummary(),
            this.alertObat(),
        ]);

        return {
            obat: obatSummary,
            peringatan_expired: alertObat,
        };
    }
}
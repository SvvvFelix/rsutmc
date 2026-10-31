
import prisma from "../config/prisma.js";
import { getDataHarianPrismaOrm } from "../utils/dateForPrismaOrm.js";

export class BedahService {
    async statusBedah(tanggal) {
        const { start, end } = getDataHarianPrismaOrm(tanggal);

        const bedah = await prisma.$queryRaw`
            SELECT
                d.nm_dokter,
                bo.kode_paket,
                bo.kd_ruang_ok,
                COUNT(*) AS total_operasi,

                SUM(
                    CASE
                        WHEN bo.status = 'Menunggu' THEN 1
                        ELSE 0
                    END
                ) AS proses_menunggu,

                SUM(
                    CASE
                        WHEN bo.status = 'Proses Operasi' THEN 1
                        ELSE 0
                    END
                ) AS proses_operasi,

                SUM(
                    CASE
                        WHEN bo.status = 'Selesai' THEN 1
                        ELSE 0
                    END
                ) AS proses_selesai

            FROM booking_operasi bo

            INNER JOIN reg_periksa r
                ON bo.no_rawat = r.no_rawat

            INNER JOIN dokter d
                ON bo.kd_dokter = d.kd_dokter

            WHERE
                r.tgl_registrasi >= ${start}
                AND r.tgl_registrasi < ${end}
                AND r.stts != 'Batal'
                AND r.stts_daftar IN ('Lama', 'Baru')
                AND bo.kd_ruang_ok IS NOT NULL

            GROUP BY
                d.nm_dokter,
                bo.kode_paket,
                bo.kd_ruang_ok

            ORDER BY bo.kd_ruang_ok
        `;

        if (!bedah || bedah.length === 0) {
            return "Belum ada pasien Operasi";
        }

        const dataBedah = bedah.map((item) => ({
            nama_dokter: item.nm_dokter,
            kode_paket: Number(item.kode_paket ?? 0),
            kode_ruang_ok: Number(item.kd_ruang_ok ?? 0),
            total_operasi: Number(item.total_operasi ?? 0),
            proses_menunggu: Number(item.proses_menunggu ?? 0),
            proses_operasi: Number(item.proses_operasi ?? 0),
            proses_selesai: Number(item.proses_selesai ?? 0),
        }));

        const dataBedahValidasi = [];

        for (const item of dataBedah) {
            const nama_dokter =
                item.nama_dokter != null ? item.nama_dokter : "-";

            const kode_paket =
                item.kode_paket != null ? item.kode_paket : 0;

            const kode_ruang_ok =
                item.kode_ruang_ok != null ? item.kode_ruang_ok : 0;

            const total_operasi =
                item.total_operasi != null ? item.total_operasi : 0;

            const proses_menunggu =
                item.proses_menunggu != null ? item.proses_menunggu : 0;

            const proses_operasi =
                item.proses_operasi != null ? item.proses_operasi : 0;

            const proses_selesai =
                item.proses_selesai != null ? item.proses_selesai : 0;

            dataBedahValidasi.push({
                nama_dokter,
                kode_paket,
                kode_ruang_ok,
                total_operasi,
                proses_menunggu,
                proses_operasi,
                proses_selesai,
            });
        }

        const alertMessage = [];

        for (const data of dataBedahValidasi) {
            if (data.proses_menunggu > 0) {
                alertMessage.push(
                    `${data.nama_dokter} memiliki ${data.proses_menunggu} operasi menunggu`
                );
            }

            if (data.proses_operasi > 0) {
                alertMessage.push(
                    `${data.nama_dokter} memiliki ${data.proses_operasi} operasi sedang berlangsung`
                );
            }

            if (data.proses_selesai > 0) {
                alertMessage.push(
                    `${data.nama_dokter} sudah menyelesaikan ${data.proses_selesai} operasi `
                )
            }
        }

        return {
            ringkasan_bedah: dataBedahValidasi,
            alert_message: alertMessage,
        };
    }
}

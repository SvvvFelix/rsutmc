
import prisma from "../config/prisma.js";
import { getDataHarian } from "../utils/dateForPrismaQueryRaw.js";

export class BedahService {
    async statusBedah(tanggal) {
        const { start, end } = getDataHarian(tanggal);

        const bedah = await prisma.$queryRaw`
            SELECT
                d.nm_dokter,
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

            LEFT JOIN operasi o
            ON bo.no_rawat = o.no_rawat

            WHERE
                r.tgl_registrasi >= ${start}
                AND r.tgl_registrasi < ${end}
                AND r.stts != 'Batal'
                AND r.stts_daftar IN ('Lama', 'Baru')
                AND bo.kd_ruang_ok IS NOT NULL

            GROUP BY
                d.nm_dokter,
                bo.kd_ruang_ok

            ORDER BY bo.kd_ruang_ok
        `;

        if (!bedah || bedah.length === 0) {
            return "Belum ada pasien Operasi";
        }

        const dataBedah = bedah.map((item) => ({
            nama_dokter: item.nm_dokter ?? "-",
            kode_ruang_ok: item.kd_ruang_ok ?? "-",
            total_operasi: Number(item.total_operasi ?? 0),
            proses_menunggu: Number(item.proses_menunggu ?? 0),
            proses_operasi: Number(item.proses_operasi ?? 0),
            proses_selesai: Number(item.proses_selesai ?? 0),
        }));

        const alertMessage = [];

        for (const data of dataBedah) {
            if (data.proses_menunggu > 0) {
                alertMessage.push(
                    `${data.nama_dokter} memiliki ${data.proses_menunggu} operasi menunggu`
                );
            } else 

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
            ringkasan_bedah_hari_ini: dataBedah,
            alert_message_hari_ini: alertMessage,
        };
    }

    async alertMessage() {
        const alert = await prisma.$queryRaw`
        SELECT
        d.nm_dokter,
        bo.no_rawat,
        bo.kd_ruang_ok,
        bo.status

    FROM booking_operasi bo

    INNER JOIN dokter d
        ON bo.kd_dokter = d.kd_dokter

    INNER JOIN reg_periksa r
        ON bo.no_rawat = r.no_rawat

    WHERE
        bo.status = 'Menunggu'
        AND r.stts != 'Batal'
        AND r.stts_daftar IN ('Lama', 'Baru')
        AND bo.kd_ruang_ok IS NOT NULL

    ORDER BY bo.kd_ruang_ok
    `

    

    const dataBelumOperasi = alert.map((item) => ({
        nomor_rawat: item.no_rawat,
        nama_dokter: item.nm_dokter,
        kode_ruang_ok: item.kd_ruang_ok,
        pasien_menunggu: item.status,
    }))


    return {
        message: dataBelumOperasi,
    }

    }

    async mainFunction(tanggal) {
        const [statusBedah, alertMessage] = await Promise.all([
            this.statusBedah(tanggal),
            this.alertMessage(),
        ])

        return {
            bedah: statusBedah,
            alert_message: alertMessage,
        }
    }
}

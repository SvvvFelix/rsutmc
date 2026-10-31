import prisma from "../config/prisma.js";
import { getDataHarian } from "../utils/dateForPrismaQueryRaw.js";



export class FarmasiService{
    async getFarmasiSummary(tanggal) {
        const {start, end} = getDataHarian(tanggal)

        const summaryFarmasi = await prisma.$queryRaw`
        SELECT
        p.nama,
        COUNT(DISTINCT ro.no_resep) AS total_resep,
        SUM(
            CASE
                WHEN ro.status = 'ralan'
                THEN 1
                ELSE 0
            END
        ) AS total_resep_rawat_jalan,

        SUM(
            CASE
                WHEN ro.status = 'ranap'
                THEN 1
                ELSE 0
            END
        ) AS total_resep_rawat_inap

        FROM resep_obat ro

        LEFT JOIN reg_periksa r
        ON ro.no_rawat = r.no_rawat

        LEFT JOIN telaah_farmasi tf
        ON ro.no_resep = tf.no_resep

        LEFT JOIN petugas p
        ON tf.nip = p.nip

        WHERE r.tgl_registrasi >= ${start}
        AND r.tgl_registrasi < ${end}
        AND r.stts_daftar IN ('Lama','Baru')

        GROUP BY p.nip, p.nama
        ORDER BY p.nama
        `

        const farmasi = summaryFarmasi.map((item) => ({
            nama_petugas: item.nama,
            resep_rawat_jalan: Number(item.total_resep_rawat_jalan ?? 0),
            resep_rawat_inap: Number(item.total_resep_rawat_inap ?? 0),
        }))

        const totalResep = Number(summaryFarmasi[0]?.total_resep ?? 0)

        return {
            total_resep: totalResep,
            ringkasan_farmasi: farmasi,
        }
    }
}
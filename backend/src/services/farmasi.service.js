import prisma from "../config/prisma.js";
import { getDataHarian } from "../utils/date.js";



export class FarmasiService{
    async getFarmasiSummary() {
        const {start, end} = getDataHarian()

        const summaryFarmasi = await prisma.$queryRaw`
        SELECT
        p.nama,
        COUNT(*) AS total_resep,
        SUM(
            CASE
                WHEN status = 'ralan'
                THEN 1
                ELSE 0
            END
        ) AS total_resep_rawat_jalan,

         SUM(
            CASE
                WHEN status = 'ranap'
            END
        ) AS total_resep_rawat_inap

        FROM resepObat ro

        LEFT JOIN regPeriksa r
        ON ro.no_rawat = r.no_rawat
        AND r.tgl_registrasi >= ${start}
        AND r.tgl_registrasi < ${end}
        AND r.stts_daftar IN ('Lama','Baru')

        LEFT JOIN telaahFarmasi tf
        ON ro.no_resep = tf.no_resep

        LEFT JOIN petugas p
        ON tf.nip = p.nip

        ORDER BY ro.tgl_peresepan
        `

        const farmasi = summaryFarmasi.map((item) => ({
            nama_petugas: item.nama,
            resep_rawat_jalan: Number(item.total_resep_rawat_jalan),
            resep_rawat_inap: Number(item.total_resep_rawat_inap)
        }))


        return {
            farmasi: {
                ringkasan_farmasi: farmasi,
            }
        }
    }
}
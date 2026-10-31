import prisma from "../config/prisma.js";

import { getDataHarian } from "../utils/dateForPrismaQueryRaw.js";

export class StationPasien{
    async station(tanggal) {
        const {start, end} = getDataHarian(tanggal)

        const ringkasanPoli = await prisma.$queryRaw`
        SELECT
        d.nm_dokter,
        p.kd_poli,
        p.nm_poli,
        COUNT(r.kd_poli) AS total_poli,
        SUM(
            CASE
                WHEN stts = 'Belum'
                THEN 1
                ELSE 0
            END
        ) AS belum_diperiksa,

        SUM(
            CASE
                WHEN stts = 'Sudah'
                THEN 1
                ELSE 0
            END
        ) AS sudah_diperiksa

        FROM poliklinik p

        LEFT JOIN reg_periksa r
        ON r.kd_poli = p.kd_poli
        AND r.stts_daftar IN ('Lama','Baru')
        AND r.tgl_registrasi >= ${start} 
        AND r.tgl_registrasi < ${end}
        AND r.stts != 'Batal'

        INNER JOIN dokter d
        ON r.kd_dokter = d.kd_dokter

        WHERE p.kd_poli IN (
        'IGDK', 'U0001','U0002','U0003','U0004','U0005','U0006','U0007','U0008','U0009','U0010',
        'U0011','U0012','U0013','U0014','U0015','U0016','U0017','U0018','U0019','U0020')
        
        
        GROUP BY d.nm_dokter, p.kd_poli, p.nm_poli
        ORDER BY p.kd_poli
        `

        const poli = ringkasanPoli.map((item) => ({
            nama_dokter: item.nm_dokter,
            kd_poli: item.kd_poli,
            nama_poli: item.nm_poli,
            sudah_diperiksa: Number(item.sudah_diperiksa ?? 0),
            belum_diperiksa: Number(item.belum_diperiksa ?? 0)
        }))
        

        const alertMessage = []

        for (const data of poli) {
            if (data.belum_diperiksa >= 7) {
                alertMessage.push(`${data.nama_poli}: ${data.belum_diperiksa} pasien sedang menunggu`)
            }
        }
        
        
        return {
            poli: {
                ringkasan_poli: poli,
                alertMessage,
            }
        }
    }
}
import prisma from "../config/prisma.js";

export class KamarService{
    async kamarTersedia() {
        const kamarTersedia = await prisma.$queryRaw`
        SELECT
            kelas,
            kd_bangsal,
            COUNT(*) AS total_kamar,
            SUM(
                CASE
                    WHEN status = 'KOSONG'
                    THEN 1
                    ELSE 0
                END
            ) AS kamar_tersedia,

            SUM(
                CASE
                WHEN status = 'ISI'
                THEN 1 
                ELSE 0
                END
            ) AS kamar_terisi
        
        FROM kamar  
        WHERE kelas IN ('kelas 1', 'kelas 2', 'kelas 3', 'kelas VIP')
        GROUP BY kelas, kd_bangsal
        ORDER BY kelas, kd_bangsal
        ` 

        const kamarData = [];

        for (const kamar of kamarTersedia) {

            kamarData.push({
                kelas: kamar.kelas,
                kd_bangsal: kamar.kd_bangsal,
                total_kamar: Number(kamar.total_kamar),
                kamar_tersedia: Number(kamar.kamar_tersedia),
                kamar_terisi: Number(kamar.kamar_terisi)
            });

        }

        const alertMessage = []

        for (const kamar of kamarData) {

            const jumlahKamarTersedia = Number(kamar.kamar_tersedia)

            if (jumlahKamarTersedia === 0) {
                alertMessage.push({
                    kelas: kamar.kelas,
                    kd_bangsal: kamar.kd_bangsal,
                    message: `kamar ${kamar.kd_bangsal} penuh`
                })
            } else if (jumlahKamarTersedia === 1) {
                alertMessage.push({
                    kelas: kamar.kelas,
                    kd_bangsal: kamar.kd_bangsal,
                    message: `kamar ${kamar.kd_bangsal} tersisa 1`
                })
            }
        }

        return {
            kamar_tersedia:kamarData,
            alert: alertMessage,
        }
            
    }
  
    async statusKamar() {
        const [kamarDibersihkan, kamarDibooking, kamarDiperbaiki] = await Promise.all([
        prisma.$queryRaw`
        SELECT COUNT(*) AS kamar_dibersihkan FROM kamar
        WHERE status = 'DIBERSIHKAN'
        `,

        prisma.$queryRaw`
        SELECT COUNT(*) AS kamar_dibooking FROM kamar
        WHERE status = 'DIBOOKING' 
        `,

        prisma.$queryRaw`
        SELECT COUNT(*) AS kamar_diperbaiki FROM kamar
        WHERE status = 'PERBAIKAN'
        `,
        ])

        const totalKamarDibersihkan = Number(kamarDibersihkan[0]?.kamar_dibersihkan ?? 0)
        const totalKamarDibooking = Number(kamarDibooking[0]?.kamar_dibooking ?? 0)
        const totalKamarDiperbaiki = Number(kamarDiperbaiki[0]?.kamar_diperbaiki ?? 0)

        const validate = {
            dibersihkan: totalKamarDibersihkan,
            dibooking: totalKamarDibooking,
            diperbaiki: totalKamarDiperbaiki,
        }


        const message = []
    
        for (const [key, value] of Object.entries(validate)) {
            if (value === 0) {
                message.push(`Tidak ada kamar yang ${key}`)
            }
        }

        return {
            kamar_dibersihkan: totalKamarDibersihkan,
            kamar_dibooking: totalKamarDibooking,
            kamar_diperbaiki: totalKamarDiperbaiki,
            message,
        }
    }

    async result() {
        const [ketersediaanKamar, statusKamar] = await Promise.all([
            this.kamarTersedia(),
            this.statusKamar()
        ])

        return {
            ketersediaan_kamar: ketersediaanKamar,
            status_kamar: statusKamar,
        }
    }
} 

import prisma from "../config/prisma.js";
import { getDataHarian } from "../utils/date.js";
import { dateBulanan } from "../utils/dateBulanan.js";

export class PendapatanService{
    async pendapatanRawatJalan(tanggal) {
        
        const {start, end} = getDataHarian(tanggal)

        const pendapatanRawatJalan = await prisma.detailNotaJalan.findMany({
        where: {
            regPeriksa: {
                tgl_registrasi: {
                gte: start,
                lte: end,
             },
             stts: {
                not: "Batal"
            },
            stts_daftar: {
                in: ["Lama", "Baru"],
            },
            status_bayar: 'Sudah_Bayar'
            },
        },
        select: {
            besarBayar: true
        }
    })

    let totalPendapatanJalan = 0

    for (let i = 0; i < pendapatanRawatJalan.length; i++) {
        totalPendapatanJalan = totalPendapatanJalan + Number(pendapatanRawatJalan[i].besarBayar)
    }


    return totalPendapatanJalan

    }


    async pendapatanRawatInap(tanggal) {
        
        const {start, end} = getDataHarian(tanggal)

        const pendapatanRawatInap = await prisma.detailNotaInap.findMany({
        where: {
            regPeriksa: {
                tgl_registrasi: {
                    gte: start,  
                    lte: end
                },
                stts: {
                    not: "Batal"
                },
                stts_daftar: {
                    in: ["Lama","Baru"]
                },
                status_bayar: 'Sudah_Bayar'
            }
        },
        select: {
            besarBayar: true
        }
    })
 
    let totalPendapatanInap = 0

    for (let i = 0; i < pendapatanRawatInap.length; i++) {
        totalPendapatanInap = totalPendapatanInap + Number(pendapatanRawatInap[i].besarBayar)
    }

    return totalPendapatanInap

    }


    async totalPendapatanHarian(tanggal) {

        const [rawatJalan, rawatInap] = await Promise.all([
            this.pendapatanRawatJalan(tanggal),
            this.pendapatanRawatInap(tanggal),
        ])
        
        return {
            total_pendapatan_harian: {
            rawat_jalan: rawatJalan,
            rawat_inap: rawatInap,
            total_pendapatan_harian: rawatJalan + rawatInap,
            },
        } 
    }


    async totalPendapatanBulanan() {
        const {monthStart, monthEnd} = dateBulanan()

        const pendapatanBulananRawatJalan = await prisma.detailNotaJalan.findMany({
            where: {
            regPeriksa: {
                tgl_registrasi: {
                gte: monthStart,
                lte: monthEnd,
             },
             stts: {
                not: "Batal"
            },
            stts_daftar: {
                in: ["Lama", "Baru"],
            },
            status_bayar: 'Sudah_Bayar'
            },
        },
        select: {
            besarBayar: true
        }

        })

        let rawatJalan = 0

        for (let i = 0; i < pendapatanBulananRawatJalan.length; i++) {
            rawatJalan = rawatJalan + Number(pendapatanBulananRawatJalan[i].besarBayar)
        }

        const pendapatanBulananRawatInap = await prisma.detailNotaInap.findMany({
            where: {
            regPeriksa: {
                tgl_registrasi: {
                gte: monthStart,
                lte: monthEnd,
             },
             stts: {
                not: "Batal"
            },
            stts_daftar: {
                in: ["Lama", "Baru"],
            },
            status_bayar: 'Sudah_Bayar' 
            },
        },
        select: {
            besarBayar: true
        }

        })

        let rawatInap = 0

        for (let i = 0; i < pendapatanBulananRawatInap.length; i++) {
            rawatInap = rawatInap + Number(pendapatanBulananRawatInap[i].besarBayar)
        }

        return {
            total_bulanan_jalan: rawatJalan, 
            total_bulanan_inap: rawatInap,
            total_bulanan: rawatInap + rawatJalan
        }
    }


    async test() {
        const {monthStart, monthEnd} = dateBulanan()
        const rawatJalan = await prisma.detailNotaJalan.findMany({
            where: {
                regPeriksa: {
                    tgl_registrasi: {
                        gte: monthStart,
                        lte: monthEnd,
                    },
                }
            },
            select: {
                noRawat: true,
                namaBayar: true,
                besarBayar: true
            }
        })

        return rawatJalan
    }


    async pendapatan(tanggal) {
        const [totalHarian, totalBulanan, test] = await Promise.all([
            this.totalPendapatanHarian(tanggal),
            this.totalPendapatanBulanan(),
            this.test(),
        ])

        return {
            rawat_jalan: totalHarian.rawat_jalan,
            rawat_inap: totalHarian.rawat_inap,
            total_pendapatan_harian: totalHarian.total_pendapatan_harian,
            total_pendapatan_bulanan: totalBulanan,
            test: test,
        }
    }

    
}
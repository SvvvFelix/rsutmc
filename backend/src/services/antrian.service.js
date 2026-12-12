import prisma from "../config/prisma.js";

export class AntrianService {
    async antrianFarmasi() {
        const farmasiAntri = await prisma.$queryRaw`
        SELECT
            loket,
            antrian

            FROM antriapotek

            ORDER BY antrian DESC
            
        `

        return farmasiAntri
    }
}
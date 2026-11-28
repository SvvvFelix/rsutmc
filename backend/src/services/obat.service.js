import prisma from "../config/prisma.js";
import { dateRangeExcel } from "../utils/dateBulananExportExcel.js";
import { getExpiredRange3Month } from "../utils/dateExpiredRange3Month.js";
import ExcelJS from "exceljs";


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

export class ExportStockOpnameService {
    async formatOpname() {
        // const { monthStart, monthEnd } = dateRangeExcel(bulan);

        const formatExcel = await prisma.$queryRaw`
            SELECT
                db.kode_brng,
                db.nama_brng,
                b.nm_bangsal,
                db.expire,
                gb.stok,
                gb.no_batch


            FROM databarang db

            INNER JOIN gudangbarang gb
                ON db.kode_brng = gb.kode_brng

            INNER JOIN bangsal b
            ON gb.kd_bangsal = b.kd_bangsal

            WHERE gb.stok > 0

            ORDER BY db.nama_brng ASC
        `;



        const workbook = new ExcelJS.Workbook();

        workbook.creator = "RSU Tumpaan Medical Center";
        workbook.created = new Date();

        const worksheet = workbook.addWorksheet("Stock Opname Farmasi Apotek & Gudang");

        worksheet.columns = [
            { header: "Kode Barang", key: "kode_brng", width: 40,},
            { header: "Nama Barang", key: "nama_brng", width: 40,},
            { header: "Nama Bangsal", key: "nm_bangsal", width: 40,},
            { header: "Tanggal Expired", key: "expire", width: 20,
                style: { numFmt: "dd/mm/yyyy",},},
            { header: "No Batch", key: "no_batch", width: 15,},
            { header: "Stok", key: "stok", width: 15,},
        ];

        worksheet.addRows(
            formatExcel.map((item) => ({
                ...item,
                expire: item.expire,
            }))
        );

        const header = worksheet.getRow(1);

        header.font = { bold: true, color: { argb: "FFFFFFFF" },};

        header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF2563EB" },};

        header.alignment = { horizontal: "center", vertical: "middle",};

        header.height = 25;

        worksheet.eachRow((row) => {
            row.eachCell((cell) => {
                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" },
                };
            });
        });

        worksheet.views = [
            { state: "frozen", ySplit: 1 },
        ];

        return workbook.xlsx.writeBuffer();
    }

    async exportOpnameApotek() {
        const opnameApotek =  await prisma.$queryRaw`
        SELECT 
            db.kode_brng,
            db.nama_brng,
            b.nm_bangsal,
            db.expire,
            gb.no_batch,
            gb.stok
            

            FROM gudangbarang gb

            INNER JOIN databarang db
            ON gb.kode_brng = db.kode_brng

            INNER JOIN bangsal b
            ON gb.kd_bangsal = b.kd_bangsal

            WHERE gb.kd_bangsal = 'B0001' 
                AND gb.stok > 0

            ORDER BY db.nama_brng ASC
        `

        const workbook = new ExcelJS.Workbook();

        workbook.creator = "RSU Tumpaan Medical Center";
        workbook.created = new Date();

        const worksheet = workbook.addWorksheet("Stock Opname Farmasi Apotek");

        worksheet.columns = [
            { header: "Kode Barang", key: "kode_brng", width: 40,},
            { header: "Nama Barang", key: "nama_brng", width: 40,},
            { header: "Nama Bangsal", key: "nm_bangsal", width: 40,},
            { header: "Tanggal Expired", key: "expire", width: 20,
                style: { numFmt: "dd/mm/yyyy",},},
            { header: "No Batch", key: "no_batch", width: 15,},
            { header: "Stok", key: "stok", width: 15,},
        ];

        worksheet.addRows(
            opnameApotek.map((item) => ({
                ...item,
                expire: item.expire,
            }))
        );

        const header = worksheet.getRow(1);

        header.font = { bold: true, color: { argb: "FFFFFFFF" },};

        header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF2563EB" },};

        header.alignment = { horizontal: "center", vertical: "middle",};

        header.height = 25;

        worksheet.eachRow((row) => {
            row.eachCell((cell) => {
                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" },
                };
            });
        });

        worksheet.views = [
            { state: "frozen", ySplit: 1 },
        ];

        return workbook.xlsx.writeBuffer();

    }

    async exportOpnameApotekGudang() {
        const opnameApotek =  await prisma.$queryRaw`
        SELECT 
            db.kode_brng,
            db.nama_brng,
            b.nm_bangsal,
            db.expire,
            gb.no_batch,
            gb.stok
            

            FROM gudangbarang gb

            INNER JOIN databarang db
            ON gb.kode_brng = db.kode_brng

            INNER JOIN bangsal b
            ON gb.kd_bangsal = b.kd_bangsal

            WHERE gb.kd_bangsal = 'B0002' 
                AND gb.stok > 0

            ORDER BY db.nama_brng ASC
        `

        const workbook = new ExcelJS.Workbook();

        workbook.creator = "RSU Tumpaan Medical Center";
        workbook.created = new Date();

        const worksheet = workbook.addWorksheet("Stock Opname Farmasi Apotek Gudang");

        worksheet.columns = [
            { header: "Kode Barang", key: "kode_brng", width: 40,},
            { header: "Nama Barang", key: "nama_brng", width: 40,},
            { header: "Nama Bangsal", key: "nm_bangsal", width: 40,},
            { header: "Tanggal Expired", key: "expire", width: 20,
                style: { numFmt: "dd/mm/yyyy",},},
            { header: "No Batch", key: "no_batch", width: 15,},
            { header: "Stok", key: "stok", width: 15,},
        ];

        worksheet.addRows(
            opnameApotek.map((item) => ({
                ...item,
                expire: item.expire,
            }))
        );

        const header = worksheet.getRow(1);

        header.font = { bold: true, color: { argb: "FFFFFFFF" },};

        header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF2563EB" },};

        header.alignment = { horizontal: "center", vertical: "middle",};

        header.height = 25;

        worksheet.eachRow((row) => {
            row.eachCell((cell) => {
                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" },
                };
            });
        });

        worksheet.views = [
            { state: "frozen", ySplit: 1 },
        ];

        return workbook.xlsx.writeBuffer();

    }
}
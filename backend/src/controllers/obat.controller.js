import { ObatService, ExportStockOpnameService } from "../services/obat.service.js";

const obatService = new ObatService()
const exportStockOpnameService = new ExportStockOpnameService();



export async function obatController(req, res, next) {
    try {

        const obatFarmasi = await obatService.mainFunction()

        return res.status(200).json({
            success: true,
            message: "Berhasil ambil obat farmasi",
            data: obatFarmasi,
        })
    } catch (error) {
        next(error)
    }
}




export async function exportStockOpnameController(req, res, next) {
    try {
        const { bulan } = req.query;

        if (!bulan) {
            return res.status(400).json({ success: false, message: "Silahkan pilih bulan" });
        }

        const excel = await exportStockOpnameService.formatOpname(bulan);

        if (!excel) {
            return res.status(404).json({
                success: false,
                message: `Tidak ada stok yang expire pada bulan ${bulan}`,
            });
        }

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader("Content-Disposition", `attachment; filename="stock-opname-${bulan}.xlsx"`);

        res.send(Buffer.from(excel));
    } catch (error) {
        if (error.message === "Format bulan tidak valid") {
            return res.status(400).json({ success: false, message: error.message });
        }
        next(error);
    }
}


// export async function exportStockOpnameController(req, res, next) {
//     try {

//         const excel = await exportStockOpnameService.formatOpname();

//         return res.status(200).json({
//             success:  true,
//             message: "test",
//             data: excel
//         })

        
//     } catch (error) {
//         if (error.message === "Format bulan tidak valid") {
//             return res.status(400).json({ success: false, message: error.message });
//         }
//         next(error);
//     }
// }
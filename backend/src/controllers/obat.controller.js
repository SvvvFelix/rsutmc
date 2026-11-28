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
      
        const excel = await exportStockOpnameService.formatOpname();

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader("Content-Disposition", `attachment; filename="stock-opname-.xlsx"`);

        res.send(Buffer.from(excel));
    } catch (error) {
        if (error.message === "Format bulan tidak valid") {
            return res.status(400).json({ success: false, message: error.message });
        }
        next(error);
    }
}

export async function exportStockOpnameApotekController(req, res, next) {
    try {
      
        const excel = await exportStockOpnameService.exportOpnameApotek();

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader("Content-Disposition", `attachment; filename="stock-opname-.xlsx"`);

        res.send(Buffer.from(excel));
    } catch (error) {
        if (error.message === "Format bulan tidak valid") {
            return res.status(400).json({ success: false, message: error.message });
        }
        next(error);
    }
}

export async function exportStockOpnameApotekGudangController(req, res, next) {
    try {
      
        const excel = await exportStockOpnameService.exportOpnameApotekGudang();

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader("Content-Disposition", `attachment; filename="stock-opname-.xlsx"`);

        res.send(Buffer.from(excel));
    } catch (error) {
        if (error.message === "Format bulan tidak valid") {
            return res.status(400).json({ success: false, message: error.message });
        }
        next(error);
    }
}



// export async function exportStockOpnameApotekController(req, res, next) {
//     try {

//         const excel = await exportStockOpnameService.exportOpnameApotek();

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
import { FarmasiService } from "../services/farmasi.service.js";

const farmasiService = new FarmasiService();


export async function farmasiController(req, res, next) {
    try {
        const farmasi = await farmasiService.getFarmasiSummary()

        return res.status(200).json({
            success: true,
            message: "Berhasil ambil data Farmasi",
            data: farmasi,
        })
    } catch (error) {
        next(error)
    }
}
import { FarmasiService } from "../services/farmasi.service.js";

const farmasiService = new FarmasiService();


export async function farmasiController(req, res, next) {
    try {
        const {tanggal} = req.query

        const farmasi = await farmasiService.getFarmasiSummary(tanggal)

        return res.status(200).json({
            success: true,
            message: "Berhasil ambil data Farmasi",
            data: farmasi,
        })
    } catch (error) {
        next(error)
    }
}
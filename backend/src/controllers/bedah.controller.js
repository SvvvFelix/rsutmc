import { BedahService } from "../services/bedah.service.js";

const bedahService = new BedahService

export async function bedahController(req, res, next) {
    try {
    const {tanggal} = req.query

    const bedah = await bedahService.statusBedah(tanggal)

    return res.status(200).json({
        success: true,
        message: "Berhasil ambil data Bedah",
        data: bedah,
    })
    } catch (error) {
        next(error)
    }
}
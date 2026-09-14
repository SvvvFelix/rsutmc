import {PendapatanService} from "../services/pendapatan.service.js"

const pendapatanService = new PendapatanService()

export async function pendapatanController(req, res, next) {
    
    try {
        const {tanggal} = req.query
        const pendapatan = await pendapatanService.pendapatan(tanggal)

    return res.status(200).json({
        success: true,
        message: "Berhasil ambil total pendapatan hari ini",
        data: pendapatan
    })

    } catch (error) {
        next(error)
    }
}
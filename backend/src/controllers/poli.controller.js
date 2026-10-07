import { StationPasien } from "../services/poli.service.js";

const stationPasien = new StationPasien()

export async function poliController(req, res, next) {
    try {
        const {tanggal} = req.query
        const poli = await stationPasien.station(tanggal)

        return res.status(200).json({
            success: true,
            message: "Berhasil ambil data poli",
            data: poli,
        })
    } catch (error) {
        next(error)
    }
} 
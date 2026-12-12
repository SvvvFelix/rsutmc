import {AntrianService} from "../services/antrian.service.js"

const antrianService = new AntrianService()

export async function antrianController(req, res, next) {
    try {
        const result = await antrianService.antrianFarmasi()

        res.status(200).json({
            success: true,
            message: "Respon antrian berhasil",
            data: result
        })
    } catch (error) {
        next(error)
    }
}


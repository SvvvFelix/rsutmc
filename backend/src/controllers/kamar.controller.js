import { KamarService } from "../services/kamar.service.js";

const kamarService = new KamarService();

export async function kamarController(req, res, next) {
try {

    const kamarTersedia = await kamarService.kamarTersedia()

    return res.status(200).json({
        success: true,
        message: "Berhasil mengambil data tempat tidur",
        data: kamarTersedia
    }) 

} catch (error) {
    next(error)
}

}




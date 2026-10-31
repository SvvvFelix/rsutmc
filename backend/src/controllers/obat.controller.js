// import { ObatService } from "../services/obat.service.js";

// const obatService = new ObatService()

// export async function obatController(req, res, next) {
//     try {
//         const {obat} = req.body

//         const obatFarmasi = await obatService.alertObat(obat)

//         return res.status(200).json({
//             success: true,
//             message: "Berhasil ambil obat farmasi",
//             data: obatFarmasi,
//         })
//     } catch (error) {
//         next(error)
//     }
// }
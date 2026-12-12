import express from "express";

import { getTotalDataHarian } from "../controllers/totalPasienHarian.controller.js";
import { chart } from "../controllers/grafikData.controller.js";
import { auth } from "../controllers/auth.controller.js";
import { filterPasien } from "../controllers/pasienRanap.controller.js";
import { attendanceController } from "../controllers/attendance.controller.js";
import { dashboardBed } from "../controllers/bedPasien.controller.js";
import {
  getAllPetugasController,
  filterPetugasController,
} from "../controllers/petugas.controller.js";
import { moduleJwt } from "../middleware/authMiddleware.js";
import {pendapatanController} from "../controllers/pendapatan.controller.js"
import { kamarController } from "../controllers/kamar.controller.js";
import { poliController } from "../controllers/poli.controller.js";
import { farmasiController } from "../controllers/farmasi.controller.js";
import { obatController,exportStockOpnameController, exportStockOpnameApotekController, exportStockOpnameApotekGudangController } from "../controllers/obat.controller.js";
import { bedahController } from "../controllers/bedah.controller.js";
import { antrianController } from "../controllers/antrian.controller.js";

const router = express.Router();

// auth
router.post("/login", auth);

router.use(moduleJwt);
router.get("/data-harian", getTotalDataHarian);
router.get("/grafik", chart);
router.get("/pasien-ranap", filterPasien);
router.get("/presensi", attendanceController);
router.get("/bed", dashboardBed);
router.get("/petugas", getAllPetugasController);
router.get("/pendapatan", pendapatanController);
router.get("/kamar", kamarController)
router.get("/poli", poliController)

router.get("/farmasi", farmasiController)
router.get("/farmasi/obat", obatController) 
router.get("/farmasi/opname", exportStockOpnameController)
router.get("/farmasi/opname/apotek", exportStockOpnameApotekController) 
router.get("/farmasi/opname/gudang", exportStockOpnameApotekGudangController) 

router.get("/antrian/farmasi", antrianController) 


router.get("/bedah", bedahController)
router.post("/search-petugas", filterPetugasController);


export default router;
 
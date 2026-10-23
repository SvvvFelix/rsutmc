
import {
    jest,
    describe,
    it,
    expect,
    beforeEach,
} from "@jest/globals";

const mockGetFarmasiSummary = jest.fn();

jest.unstable_mockModule("../../services/farmasi.service.js", () => ({
    FarmasiService: jest.fn().mockImplementation(() => ({
        getFarmasiSummary: mockGetFarmasiSummary,
    })),
}));

const { farmasiController } = await import(
    "../../controllers/farmasi.controller.js"
);

describe("farmasiController", () => {
    let req;
    let res;
    let next;

    beforeEach(() => {
        jest.clearAllMocks();

        req = { query: {} };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };

        next = jest.fn();
    });

    it("berhasil mengembalikan ringkasan farmasi", async () => {
        const farmasi = {
            total_resep: 2,
            ringkasan_farmasi: [
                {
                    nama_petugas: "MARLISA S. KALEB",
                    resep_rawat_jalan: 2,
                    resep_rawat_inap: 0,
                },
            ],
        };

        mockGetFarmasiSummary.mockResolvedValue(farmasi);
        req.query.tanggal = "2026-10-23";

        await farmasiController(req, res, next);

        expect(mockGetFarmasiSummary).toHaveBeenCalledWith(
            "2026-10-23"
        );

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: "Berhasil ambil data Farmasi",
            data: farmasi,
        });

        expect(next).not.toHaveBeenCalled();
    });

    it("tetap memproses request tanpa parameter tanggal", async () => {
        mockGetFarmasiSummary.mockResolvedValue({
            total_resep: 0,
            ringkasan_farmasi: [],
        });

        await farmasiController(req, res, next);

        expect(mockGetFarmasiSummary).toHaveBeenCalledWith(
            undefined
        );
        expect(res.status).toHaveBeenCalledWith(200);
    });

    it("meneruskan error service ke error handler melalui next", async () => {
        const error = new Error("Database connection failed");

        mockGetFarmasiSummary.mockRejectedValue(error);

        req.query.tanggal = "2026-10-23";

        await farmasiController(req, res, next);

        expect(next).toHaveBeenCalledWith(error);
        expect(res.status).not.toHaveBeenCalled();
        expect(res.json).not.toHaveBeenCalled();
    });
});

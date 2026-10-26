
import { jest, describe, it, expect, beforeEach } from "@jest/globals";

const mockPendapatan = jest.fn();

jest.unstable_mockModule(
    "../../services/pendapatan.service.js",
    () => ({
        PendapatanService: jest.fn().mockImplementation(() => ({
            pendapatan: mockPendapatan,
        })),
    })
);

const { pendapatanController } = await import(
    "../../controllers/pendapatan.controller.js"
);

describe("pendapatanController", () => {
    let req;
    let res;
    let next;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            query: {
                tanggal: "2026-10-26",
            },
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };

        next = jest.fn();
    });

    it("mengembalikan status 200 dan data pendapatan", async () => {
        const mockData = {
            rawat_jalan: 300000,
            rawat_inap: 700000,
            total_pendapatan_harian: 1000000,
            total_pendapatan_bulanan: {
                total_bulanan_jalan: 1500000,
                total_bulanan_inap: 2500000,
                total_bulanan: 4000000,
            },
        };

        mockPendapatan.mockResolvedValue(mockData);

        await pendapatanController(req, res, next);

        expect(mockPendapatan).toHaveBeenCalledWith("2026-10-26");

        expect(res.status).toHaveBeenCalledWith(200);

        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: "Berhasil ambil total pendapatan hari ini",
            data: mockData,
        });

        expect(next).not.toHaveBeenCalled();
    });

    it("mengirim undefined jika query tanggal tidak tersedia", async () => {
        req.query = {};

        mockPendapatan.mockResolvedValue({
            rawat_jalan: 0,
            rawat_inap: 0,
            total_pendapatan_harian: 0,
            total_pendapatan_bulanan: {
                total_bulanan_jalan: 0,
                total_bulanan_inap: 0,
                total_bulanan: 0,
            },
        });

        await pendapatanController(req, res, next);

        expect(mockPendapatan).toHaveBeenCalledWith(undefined);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(next).not.toHaveBeenCalled();
    });

    it("meneruskan error ke middleware berikutnya", async () => {
        const error = new Error("Database error");

        mockPendapatan.mockRejectedValue(error);

        await pendapatanController(req, res, next);

        expect(next).toHaveBeenCalledWith(error);
        expect(res.status).not.toHaveBeenCalled();
        expect(res.json).not.toHaveBeenCalled();
    });
});

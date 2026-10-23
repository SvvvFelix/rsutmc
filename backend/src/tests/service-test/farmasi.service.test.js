
import {
    jest,
    describe,
    it,
    expect,
    beforeEach,
} from "@jest/globals";

jest.unstable_mockModule("../../config/prisma.js", () => ({
    default: {
        $queryRaw: jest.fn(),
    },
}));

jest.unstable_mockModule("../../utils/date.js", () => ({
    getDataHarian: jest.fn(),
}));

const { default: prisma } = await import("../../config/prisma.js");
const { getDataHarian } = await import("../../utils/date.js");
const { FarmasiService } = await import(
    "../../services/farmasi.service.js"
);

describe("FarmasiService.getFarmasiSummary", () => {
    let farmasiService;

    const tanggal = "2026-10-23";
    const start = new Date("2026-10-22T16:00:00.000Z");
    const end = new Date("2026-10-23T16:00:00.000Z");

    beforeEach(() => {
        jest.clearAllMocks();

        farmasiService = new FarmasiService();

        getDataHarian.mockReturnValue({
            start,
            end,
        });
    });

    it("berhasil mengambil ringkasan farmasi", async () => {
        prisma.$queryRaw.mockResolvedValue([
            {
                nama: "MARLISA S. KALEB",
                total_resep: 2,
                total_resep_rawat_jalan: 2,
                total_resep_rawat_inap: 0,
            },
        ]);

        const result =
            await farmasiService.getFarmasiSummary(tanggal);

        expect(result).toEqual({
            total_resep: 2,
            ringkasan_farmasi: [
                {
                    nama_petugas: "MARLISA S. KALEB",
                    resep_rawat_jalan: 2,
                    resep_rawat_inap: 0,
                },
            ],
        });
    });

    it("meneruskan tanggal ke getDataHarian", async () => {
        prisma.$queryRaw.mockResolvedValue([]);

        await farmasiService.getFarmasiSummary(tanggal);

        expect(getDataHarian).toHaveBeenCalledTimes(1);
        expect(getDataHarian).toHaveBeenCalledWith(tanggal);
    });

    it("menggunakan start dan end dari getDataHarian pada query", async () => {
        prisma.$queryRaw.mockResolvedValue([]);

        await farmasiService.getFarmasiSummary(tanggal);

        const [queryStrings, queryStart, queryEnd] =
            prisma.$queryRaw.mock.calls[0];

        expect(Array.from(queryStrings).join("")).toContain(
            "r.tgl_registrasi >= "
        );

        expect(Array.from(queryStrings).join("")).toContain(
            "AND r.tgl_registrasi < "
        );

        expect(queryStart).toEqual(start);
        expect(queryEnd).toEqual(end);
    });

    it("menggunakan rentang tanggal setengah terbuka", async () => {
        prisma.$queryRaw.mockResolvedValue([]);

        await farmasiService.getFarmasiSummary(tanggal);

        const [queryStrings] = prisma.$queryRaw.mock.calls[0];
        const sql = Array.from(queryStrings).join("?");

        expect(sql).toContain("r.tgl_registrasi >= ?");
        expect(sql).toContain("r.tgl_registrasi < ?");
    });

    it("mengonversi nilai hasil query menjadi Number", async () => {
        prisma.$queryRaw.mockResolvedValue([
            {
                nama: "MARLISA S. KALEB",
                total_resep: 5n,
                total_resep_rawat_jalan: 3n,
                total_resep_rawat_inap: 2n,
            },
        ]);

        const result =
            await farmasiService.getFarmasiSummary(tanggal);

        expect(result.total_resep).toBe(5);
        expect(result.ringkasan_farmasi[0]).toEqual({
            nama_petugas: "MARLISA S. KALEB",
            resep_rawat_jalan: 3,
            resep_rawat_inap: 2,
        });

        expect(typeof result.total_resep).toBe("number");
        expect(
            typeof result.ringkasan_farmasi[0].resep_rawat_jalan
        ).toBe("number");
    });

    it("mengubah nilai null menjadi 0 pada ringkasan", async () => {
        prisma.$queryRaw.mockResolvedValue([
            {
                nama: "MARLISA S. KALEB",
                total_resep: 1,
                total_resep_rawat_jalan: null,
                total_resep_rawat_inap: null,
            },
        ]);

        const result =
            await farmasiService.getFarmasiSummary(tanggal);

        expect(result.ringkasan_farmasi).toEqual([
            {
                nama_petugas: "MARLISA S. KALEB",
                resep_rawat_jalan: 0,
                resep_rawat_inap: 0,
            },
        ]);
    });

    it("mengembalikan total resep 0 dan array kosong jika tidak ada data", async () => {
        prisma.$queryRaw.mockResolvedValue([]);

        const result =
            await farmasiService.getFarmasiSummary(tanggal);

        expect(result).toEqual({
            total_resep: 0,
            ringkasan_farmasi: [],
        });
    });

    it("memetakan beberapa petugas menjadi ringkasan terpisah", async () => {
        prisma.$queryRaw.mockResolvedValue([
            {
                nama: "ANDI",
                total_resep: 2,
                total_resep_rawat_jalan: 2,
                total_resep_rawat_inap: 0,
            },
            {
                nama: "BUDI",
                total_resep: 3,
                total_resep_rawat_jalan: 1,
                total_resep_rawat_inap: 2,
            },
        ]);

        const result =
            await farmasiService.getFarmasiSummary(tanggal);

        expect(result.ringkasan_farmasi).toEqual([
            {
                nama_petugas: "ANDI",
                resep_rawat_jalan: 2,
                resep_rawat_inap: 0,
            },
            {
                nama_petugas: "BUDI",
                resep_rawat_jalan: 1,
                resep_rawat_inap: 2,
            },
        ]);
    });

    it("menggunakan total_resep dari kelompok pertama sesuai implementasi saat ini", async () => {
        prisma.$queryRaw.mockResolvedValue([
            {
                nama: "ANDI",
                total_resep: 2,
                total_resep_rawat_jalan: 2,
                total_resep_rawat_inap: 0,
            },
            {
                nama: "BUDI",
                total_resep: 3,
                total_resep_rawat_jalan: 1,
                total_resep_rawat_inap: 2,
            },
        ]);

        const result =
            await farmasiService.getFarmasiSummary(tanggal);

        // Mendokumentasikan perilaku kode sekarang, bukan
        // total resep keseluruhan yang diharapkan.
        expect(result.total_resep).toBe(2);
    });

    it("meneruskan error ketika query Prisma gagal", async () => {
        prisma.$queryRaw.mockRejectedValue(
            new Error("Database connection failed")
        );

        await expect(
            farmasiService.getFarmasiSummary(tanggal)
        ).rejects.toThrow("Database connection failed");
    });
});

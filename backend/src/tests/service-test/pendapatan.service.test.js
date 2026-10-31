
import { describe, test, expect, jest, beforeEach } from "@jest/globals";

const mockFindManyJalan = jest.fn();
const mockFindManyInap = jest.fn();
const mockDateBulanan = jest.fn();

jest.unstable_mockModule("../../config/prisma.js", () => ({
    default: {
        detailNotaJalan: {
            findMany: mockFindManyJalan,
        },
        detailNotaInap: {
            findMany: mockFindManyInap,
        },
    },
}));

jest.unstable_mockModule("../../utils/dateBulanan.js", () => ({
    dateBulanan: mockDateBulanan,
}));

const { PendapatanService } = await import(
    "../../services/pendapatan.service.js"
);

describe("PendapatanService", () => {
    let service;

    beforeEach(() => {
        jest.clearAllMocks();

        service = new PendapatanService();

        mockDateBulanan.mockReturnValue({
            monthStart: new Date("2026-10-01T00:00:00.000Z"),
            monthEnd: new Date("2026-11-01T00:00:00.000Z"),
        });
    });

    test("menghitung pendapatan rawat jalan", async () => {
        mockFindManyJalan.mockResolvedValue([
            { besarBayar: 100000 },
            { besarBayar: 250000 },
            { besarBayar: "50000" },
        ]);

        const result = await service.pendapatanRawatJalan("2026-10-29");

        expect(result).toBe(400000);
        expect(mockFindManyJalan).toHaveBeenCalledTimes(1);
    });

    test("mengembalikan 0 jika tidak ada pendapatan rawat jalan", async () => {
        mockFindManyJalan.mockResolvedValue([]);

        const result = await service.pendapatanRawatJalan("2026-10-29");

        expect(result).toBe(0);
    });

    test("menghitung pendapatan rawat inap", async () => {
        mockFindManyInap.mockResolvedValue([
            { besarBayar: 500000 },
            { besarBayar: 750000 },
        ]);

        const result = await service.pendapatanRawatInap("2026-10-29");

        expect(result).toBe(1250000);
        expect(mockFindManyInap).toHaveBeenCalledTimes(1);
    });

    test("mengembalikan 0 jika tidak ada pendapatan rawat inap", async () => {
        mockFindManyInap.mockResolvedValue([]);

        const result = await service.pendapatanRawatInap("2026-10-29");

        expect(result).toBe(0);
    });

    test("menghitung total pendapatan harian", async () => {
        mockFindManyJalan.mockResolvedValue([
            { besarBayar: 300000 },
            { besarBayar: 200000 },
        ]);

        mockFindManyInap.mockResolvedValue([
            { besarBayar: 1000000 },
        ]);

        const result = await service.totalPendapatanHarian("2026-10-29");

        expect(result).toEqual({
            rawat_jalan: 500000,
            rawat_inap: 1000000,
            total_pendapatan_harian: 1500000,
        });

        expect(mockFindManyJalan).toHaveBeenCalledTimes(1);
        expect(mockFindManyInap).toHaveBeenCalledTimes(1);
    });

    test("menghitung total pendapatan bulanan", async () => {
        mockFindManyJalan.mockResolvedValue([
            { besarBayar: 1000000 },
            { besarBayar: 500000 },
        ]);

        mockFindManyInap.mockResolvedValue([
            { besarBayar: 2000000 },
            { besarBayar: 1000000 },
        ]);

        const result = await service.totalPendapatanBulanan();

        expect(result).toEqual({
            total_bulanan_jalan: 1500000,
            total_bulanan_inap: 3000000,
            total_bulanan: 4500000,
        });

        expect(mockDateBulanan).toHaveBeenCalledTimes(1);
    });

    test("mengembalikan 0 untuk pendapatan bulanan jika data kosong", async () => {
        mockFindManyJalan.mockResolvedValue([]);
        mockFindManyInap.mockResolvedValue([]);

        const result = await service.totalPendapatanBulanan();

        expect(result).toEqual({
            total_bulanan_jalan: 0,
            total_bulanan_inap: 0,
            total_bulanan: 0,
        });
    });

    test("menggabungkan ringkasan pendapatan harian dan bulanan", async () => {
        mockFindManyJalan
            .mockResolvedValueOnce([
                { besarBayar: 300000 },
            ])
            .mockResolvedValueOnce([
                { besarBayar: 1000000 },
            ]);

        mockFindManyInap
            .mockResolvedValueOnce([
                { besarBayar: 700000 },
            ])
            .mockResolvedValueOnce([
                { besarBayar: 2000000 },
            ]);

        const result = await service.pendapatan("2026-10-29");

        expect(result).toEqual({
            ringkasan_total_pendapatan_harian: {
                rawat_jalan: 300000,
                rawat_inap: 700000,
                total_pendapatan_harian: 1000000,
            },
            ringkasan_total_pendapatan_bulanan: {
                total_bulanan_jalan: 1000000,
                total_bulanan_inap: 2000000,
                total_bulanan: 3000000,
            },
        });
    });
});

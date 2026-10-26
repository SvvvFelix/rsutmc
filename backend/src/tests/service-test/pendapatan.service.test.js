
import { jest, describe, it, expect, beforeEach } from "@jest/globals";

const mockFindManyJalan = jest.fn();
const mockFindManyInap = jest.fn();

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

const mockGetDataHarian = jest.fn();
const mockDateBulanan = jest.fn();

jest.unstable_mockModule("../../utils/date.js", () => ({
    getDataHarian: mockGetDataHarian,
}));

jest.unstable_mockModule("../../utils/dateBulanan.js", () => ({
    dateBulanan: mockDateBulanan,
}));

const { PendapatanService } = await import(
    "../../services/pendapatan.service.js"
);

describe("PendapatanService", () => {
    let service;

    const tanggal = "2026-10-26";
    const start = new Date("2026-10-26T00:00:00");
    const end = new Date("2026-10-26T23:59:59");
    const monthStart = new Date("2026-10-01T00:00:00");
    const monthEnd = new Date("2026-10-31T23:59:59");

    beforeEach(() => {
        jest.clearAllMocks();

        service = new PendapatanService();

        mockGetDataHarian.mockReturnValue({ start, end });
        mockDateBulanan.mockReturnValue({ monthStart, monthEnd });

        mockFindManyJalan.mockResolvedValue([]);
        mockFindManyInap.mockResolvedValue([]);
    });

    describe("pendapatanRawatJalan", () => {
        it("menghitung total pendapatan rawat jalan", async () => {
            mockFindManyJalan.mockResolvedValue([
                { besarBayar: 100000 },
                { besarBayar: 200000 },
                { besarBayar: "50000" },
            ]);

            const result = await service.pendapatanRawatJalan(tanggal);

            expect(result).toBe(350000);
            expect(mockGetDataHarian).toHaveBeenCalledWith(tanggal);

            expect(mockFindManyJalan).toHaveBeenCalledWith({
                where: {
                    regPeriksa: {
                        tgl_registrasi: {
                            gte: start,
                            lte: end,
                        },
                        stts: { not: "Batal" },
                        stts_daftar: { in: ["Lama", "Baru"] },
                        status_bayar: "Sudah_Bayar",
                    },
                },
                select: {
                    besarBayar: true,
                },
            });
        });

        it("mengembalikan 0 jika data kosong", async () => {
            const result = await service.pendapatanRawatJalan(tanggal);

            expect(result).toBe(0);
        });

        it("meneruskan error dari Prisma", async () => {
            mockFindManyJalan.mockRejectedValue(
                new Error("Database error")
            );

            await expect(
                service.pendapatanRawatJalan(tanggal)
            ).rejects.toThrow("Database error");
        });
    });

    describe("pendapatanRawatInap", () => {
        it("menghitung total pendapatan rawat inap", async () => {
            mockFindManyInap.mockResolvedValue([
                { besarBayar: 400000 },
                { besarBayar: "150000" },
            ]);

            const result = await service.pendapatanRawatInap(tanggal);

            expect(result).toBe(550000);
            expect(mockGetDataHarian).toHaveBeenCalledWith(tanggal);

            expect(mockFindManyInap).toHaveBeenCalledWith({
                where: {
                    regPeriksa: {
                        tgl_registrasi: {
                            gte: start,
                            lte: end,
                        },
                        stts: { not: "Batal" },
                        stts_daftar: { in: ["Lama", "Baru"] },
                        status_bayar: "Sudah_Bayar",
                    },
                },
                select: {
                    besarBayar: true,
                },
            });
        });

        it("mengembalikan 0 jika data kosong", async () => {
            const result = await service.pendapatanRawatInap(tanggal);

            expect(result).toBe(0);
        });

        it("meneruskan error dari Prisma", async () => {
            mockFindManyInap.mockRejectedValue(
                new Error("Database error")
            );

            await expect(
                service.pendapatanRawatInap(tanggal)
            ).rejects.toThrow("Database error");
        });
    });

    describe("totalPendapatanHarian", () => {
        it("menggabungkan pendapatan jalan dan inap dalam nested object", async () => {
            mockFindManyJalan.mockResolvedValue([
                { besarBayar: 300000 },
            ]);

            mockFindManyInap.mockResolvedValue([
                { besarBayar: 700000 },
            ]);

            const result = await service.totalPendapatanHarian(tanggal);

            expect(result).toEqual({
                total_pendapatan_harian: {
                    rawat_jalan: 300000,
                    rawat_inap: 700000,
                    total_pendapatan_harian: 1000000,
                },
            });
        });

        it("mengembalikan nilai 0 jika kedua data kosong", async () => {
            const result = await service.totalPendapatanHarian(tanggal);

            expect(result).toEqual({
                total_pendapatan_harian: {
                    rawat_jalan: 0,
                    rawat_inap: 0,
                    total_pendapatan_harian: 0,
                },
            });
        });

        it("menjalankan perhitungan rawat jalan dan inap", async () => {
            await service.totalPendapatanHarian(tanggal);

            expect(mockFindManyJalan).toHaveBeenCalledTimes(1);
            expect(mockFindManyInap).toHaveBeenCalledTimes(1);
        });
    });

    describe("totalPendapatanBulanan", () => {
        it("menghitung total pendapatan bulanan", async () => {
            mockFindManyJalan.mockResolvedValue([
                { besarBayar: 1000000 },
                { besarBayar: "500000" },
            ]);

            mockFindManyInap.mockResolvedValue([
                { besarBayar: 2000000 },
                { besarBayar: "500000" },
            ]);

            const result = await service.totalPendapatanBulanan();

            expect(result).toEqual({
                total_bulanan_jalan: 1500000,
                total_bulanan_inap: 2500000,
                total_bulanan: 4000000,
            });

            expect(mockDateBulanan).toHaveBeenCalledTimes(1);
        });

        it("mengembalikan 0 jika data bulanan kosong", async () => {
            const result = await service.totalPendapatanBulanan();

            expect(result).toEqual({
                total_bulanan_jalan: 0,
                total_bulanan_inap: 0,
                total_bulanan: 0,
            });
        });

        it("menggunakan rentang tanggal bulanan pada query", async () => {
            await service.totalPendapatanBulanan();

            expect(mockFindManyJalan).toHaveBeenCalledWith({
                where: {
                    regPeriksa: {
                        tgl_registrasi: {
                            gte: monthStart,
                            lte: monthEnd,
                        },
                        stts: { not: "Batal" },
                        stts_daftar: { in: ["Lama", "Baru"] },
                        status_bayar: "Sudah_Bayar",
                    },
                },
                select: {
                    besarBayar: true,
                },
            });

            expect(mockFindManyInap).toHaveBeenCalledWith({
                where: {
                    regPeriksa: {
                        tgl_registrasi: {
                            gte: monthStart,
                            lte: monthEnd,
                        },
                        stts: { not: "Batal" },
                        stts_daftar: { in: ["Lama", "Baru"] },
                        status_bayar: "Sudah_Bayar",
                    },
                },
                select: {
                    besarBayar: true,
                },
            });
        });
    });

    describe("pendapatan", () => {
        it("menggabungkan hasil harian dan bulanan", async () => {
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

            const result = await service.pendapatan(tanggal);

            expect(result).toEqual({
                rawat_jalan: 300000,
                rawat_inap: 700000,
                total_pendapatan_harian: 1000000,
                total_pendapatan_bulanan: {
                    total_bulanan_jalan: 1000000,
                    total_bulanan_inap: 2000000,
                    total_bulanan: 3000000,
                },
            });
        });

        it("menggunakan tanggal pilihan untuk pendapatan harian", async () => {
            await service.pendapatan(tanggal);

            expect(mockGetDataHarian).toHaveBeenCalledWith(tanggal);
        });

        it("meneruskan error jika proses pendapatan gagal", async () => {
            mockFindManyJalan.mockRejectedValue(
                new Error("Database error")
            );

            await expect(
                service.pendapatan(tanggal)
            ).rejects.toThrow("Database error");
        });
    });
});

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from "@jest/globals";

const mockQueryRaw = jest.fn();

jest.unstable_mockModule("../../config/prisma.js", () => ({
  default: {
    
    $queryRaw: mockQueryRaw,
  },
}));

const { KamarService } = await import(
  "../../services/kamar.service.js"
);

describe("KamarService", () => {
  let service;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new KamarService();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("kamarTersedia", () => {
    test("mengembalikan data kamar dengan tipe angka", async () => {
      mockQueryRaw.mockResolvedValue([
        {
          kelas: "kelas 1",
          kd_bangsal: "A001",
          total_kamar: 10n,
          kamar_tersedia: 7n,
          kamar_terisi: 3n,
        },
      ]);

      const result = await service.kamarTersedia();

      expect(mockQueryRaw).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        kamar_tersedia: [
          {
            kelas: "kelas 1",
            kd_bangsal: "A001",
            total_kamar: 10,
            kamar_tersedia: 7,
            kamar_terisi: 3,
          },
        ],
        alert: [],
      });

      expect(
        typeof result.kamar_tersedia[0].total_kamar
      ).toBe("number");
    });

    test("membuat alert ketika kamar penuh", async () => {
      mockQueryRaw.mockResolvedValue([
        {
          kelas: "kelas 2",
          kd_bangsal: "B001",
          total_kamar: 5n,
          kamar_tersedia: 0n,
          kamar_terisi: 5n,
        },
      ]);

      const result = await service.kamarTersedia();

      expect(result.alert).toEqual([
        {
          kelas: "kelas 2",
          kd_bangsal: "B001",
          message: "kamar B001 penuh",
        },
      ]);
    });

    test("membuat alert ketika kamar tersisa satu", async () => {
      mockQueryRaw.mockResolvedValue([
        {
          kelas: "kelas 3",
          kd_bangsal: "C001",
          total_kamar: 5n,
          kamar_tersedia: 1n,
          kamar_terisi: 4n,
        },
      ]);

      const result = await service.kamarTersedia();

      expect(result.alert).toEqual([
        {
          kelas: "kelas 3",
          kd_bangsal: "C001",
          message: "kamar C001 tersisa 1",
        },
      ]);
    });

    test("tidak membuat alert ketika kamar tersedia lebih dari satu", async () => {
      mockQueryRaw.mockResolvedValue([
        {
          kelas: "kelas VIP",
          kd_bangsal: "VIP01",
          total_kamar: 10n,
          kamar_tersedia: 4n,
          kamar_terisi: 6n,
        },
      ]);

      const result = await service.kamarTersedia();

      expect(result.alert).toEqual([]);
    });

    test("mengembalikan array kosong jika tidak ada data kamar", async () => {
      mockQueryRaw.mockResolvedValue([]);

      const result = await service.kamarTersedia();

      expect(result).toEqual({
        kamar_tersedia: [],
        alert: [],
      });
    });

    test("meneruskan error jika query database gagal", async () => {
      mockQueryRaw.mockRejectedValue(
        new Error("Database connection failed")
      );

      await expect(service.kamarTersedia()).rejects.toThrow(
        "Database connection failed"
      );
    });
  });

  describe("statusKamar", () => {
    test("mengembalikan jumlah setiap status kamar", async () => {
      mockQueryRaw
        .mockResolvedValueOnce([{ kamar_dibersihkan: 3n }])
        .mockResolvedValueOnce([{ kamar_dibooking: 2n }])
        .mockResolvedValueOnce([{ kamar_diperbaiki: 1n }]);

      const result = await service.statusKamar();

      expect(mockQueryRaw).toHaveBeenCalledTimes(3);

      expect(result).toEqual({
        kamar_dibersihkan: 3,
        kamar_dibooking: 2,
        kamar_diperbaiki: 1,
        message: [],
      });
    });

    test("membuat pesan untuk status yang jumlahnya nol", async () => {
      mockQueryRaw
        .mockResolvedValueOnce([{ kamar_dibersihkan: 0n }])
        .mockResolvedValueOnce([{ kamar_dibooking: 0n }])
        .mockResolvedValueOnce([{ kamar_diperbaiki: 2n }]);

      const result = await service.statusKamar();

      expect(result).toEqual({
        kamar_dibersihkan: 0,
        kamar_dibooking: 0,
        kamar_diperbaiki: 2,
        message: [
          "Tidak ada kamar yang dibersihkan",
          "Tidak ada kamar yang dibooking",
        ],
      });
    });

    test("menggunakan angka nol jika hasil query kosong", async () => {
      mockQueryRaw
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([]);

      const result = await service.statusKamar();

      expect(result).toEqual({
        kamar_dibersihkan: 0,
        kamar_dibooking: 0,
        kamar_diperbaiki: 0,
        message: [
          "Tidak ada kamar yang dibersihkan",
          "Tidak ada kamar yang dibooking",
          "Tidak ada kamar yang diperbaiki",
        ],
      });
    });

    test("meneruskan error jika salah satu query gagal", async () => {
      const error = new Error("Database connection failed");

      mockQueryRaw
        .mockResolvedValueOnce([{ kamar_dibersihkan: 1n }])
        .mockRejectedValueOnce(error)
        .mockResolvedValueOnce([{ kamar_diperbaiki: 1n }]);

      await expect(service.statusKamar()).rejects.toThrow(
        "Database connection failed"
      );
    });
  });

  describe("result", () => {
    test("menggabungkan hasil ketersediaan dan status kamar", async () => {
      const ketersediaanKamar = {
        kamar_tersedia: [
          {
            kelas: "kelas 1",
            kd_bangsal: "A001",
            total_kamar: 10,
            kamar_tersedia: 7,
            kamar_terisi: 3,
          },
        ],
        alert: [],
      };

      const statusKamar = {
        kamar_dibersihkan: 3,
        kamar_dibooking: 2,
        kamar_diperbaiki: 1,
        message: [],
      };

      jest
        .spyOn(service, "kamarTersedia")
        .mockResolvedValue(ketersediaanKamar);

      jest
        .spyOn(service, "statusKamar")
        .mockResolvedValue(statusKamar);

      const result = await service.result();

      expect(service.kamarTersedia).toHaveBeenCalledTimes(1);
      expect(service.statusKamar).toHaveBeenCalledTimes(1);

      expect(result).toEqual({
        ketersediaan_kamar: ketersediaanKamar,
        status_kamar: statusKamar,
      });
    });

    test("meneruskan error jika proses pengambilan data gagal", async () => {
      jest
        .spyOn(service, "kamarTersedia")
        .mockRejectedValue(new Error("Gagal mengambil data kamar"));

      jest
        .spyOn(service, "statusKamar")
        .mockResolvedValue({
          kamar_dibersihkan: 0,
          kamar_dibooking: 0,
          kamar_diperbaiki: 0,
          message: [],
        });

      await expect(service.result()).rejects.toThrow(
        "Gagal mengambil data kamar"
      );
    });
  });
})
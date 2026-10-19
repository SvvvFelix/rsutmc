
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from "@jest/globals";

// Mock dependency
const mockPrisma = {
  $queryRaw: jest.fn(),
};

const mockGetDataHarian = jest.fn(() => ({
  start: new Date("2026-10-19T00:00:00"),
  end: new Date("2026-10-20T00:00:00"),
}));

jest.unstable_mockModule("../../config/prisma.js", () => ({
  default: mockPrisma,
}));

jest.unstable_mockModule("../../utils/date.js", () => ({
  getDataHarian: mockGetDataHarian,
}));

// Import service setelah mock didaftarkan
const { StationPasien } = await import(
  "../../services/poli.service.js"
);

describe("StationPasien.station", () => {
  let service;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new StationPasien();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("mengembalikan ringkasan poli dengan struktur yang benar", async () => {
    mockPrisma.$queryRaw.mockResolvedValue([
      {
        nm_dokter: "Dr. Andi",
        kd_poli: "U0001",
        nm_poli: "Penyakit Dalam",
        total_poli: 10n,
        belum_diperiksa: 3n,
        sudah_diperiksa: 7n,
      },
    ]);

    const tanggal = "2026-10-19";
    const result = await service.station(tanggal);

    expect(mockGetDataHarian).toHaveBeenCalledWith(tanggal);
    expect(mockPrisma.$queryRaw).toHaveBeenCalledTimes(1);

    expect(result).toEqual({
      poli: {
        ringkasan_poli: [
          {
            nama_dokter: "Dr. Andi",
            kd_poli: "U0001",
            nama_poli: "Penyakit Dalam",
            sudah_diperiksa: 7,
            belum_diperiksa: 3,
          },
        ],
        alertMessage: [],
      },
    });

    expect(typeof result.poli.ringkasan_poli[0].sudah_diperiksa)
      .toBe("number");
    expect(typeof result.poli.ringkasan_poli[0].belum_diperiksa)
      .toBe("number");
  });

  test("membuat alert ketika pasien belum diperiksa tepat 7", async () => {
    mockPrisma.$queryRaw.mockResolvedValue([
      {
        nm_dokter: "Dr. Budi",
        kd_poli: "U0002",
        nm_poli: "Poli Anak",
        total_poli: 7n,
        belum_diperiksa: 7n,
        sudah_diperiksa: 0n,
      },
    ]);

    const result = await service.station("2026-10-19");

    expect(result.poli.alertMessage).toEqual([
      "Poli Anak: 7 pasien sedang menunggu",
    ]);
  });

  test("membuat alert ketika pasien belum diperiksa lebih dari 7", async () => {
    mockPrisma.$queryRaw.mockResolvedValue([
      {
        nm_dokter: "Dr. Citra",
        kd_poli: "U0003",
        nm_poli: "Poli Bedah",
        total_poli: 9n,
        belum_diperiksa: 9n,
        sudah_diperiksa: 0n,
      },
    ]);

    const result = await service.station("2026-10-19");

    expect(result.poli.alertMessage).toEqual([
      "Poli Bedah: 9 pasien sedang menunggu",
    ]);
  });

  test("tidak membuat alert ketika pasien menunggu kurang dari 7", async () => {
    mockPrisma.$queryRaw.mockResolvedValue([
      {
        nm_dokter: "Dr. Dewi",
        kd_poli: "U0004",
        nm_poli: "Poli Mata",
        total_poli: 6n,
        belum_diperiksa: 6n,
        sudah_diperiksa: 0n,
      },
    ]);

    const result = await service.station("2026-10-19");

    expect(result.poli.alertMessage).toEqual([]);
  });

  test("mengembalikan array kosong jika query tidak menghasilkan data", async () => {
    mockPrisma.$queryRaw.mockResolvedValue([]);

    const result = await service.station("2026-10-19");

    expect(result).toEqual({
      poli: {
        ringkasan_poli: [],
        alertMessage: [],
      },
    });
  });

  test("mengubah nilai null menjadi angka 0", async () => {
    mockPrisma.$queryRaw.mockResolvedValue([
      {
        nm_dokter: "Dr. Rina",
        kd_poli: "U0005",
        nm_poli: "Poli Umum",
        total_poli: 0n,
        belum_diperiksa: null,
        sudah_diperiksa: null,
      },
    ]);

    const result = await service.station("2026-10-19");
    const poli = result.poli.ringkasan_poli[0];

    expect(poli.belum_diperiksa).toBe(0);
    expect(poli.sudah_diperiksa).toBe(0);
    expect(result.poli.alertMessage).toEqual([]);
  });

  test("meneruskan error jika query database gagal", async () => {
    mockPrisma.$queryRaw.mockRejectedValue(
      new Error("Database connection failed")
    );

    await expect(
      service.station("2026-10-19")
    ).rejects.toThrow("Database connection failed");
  });
});

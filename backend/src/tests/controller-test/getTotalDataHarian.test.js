
import { jest, describe, test, expect, beforeEach } from "@jest/globals";

const mockQueryRaw = jest.fn();
const mockGetDataHarian = jest.fn();

jest.unstable_mockModule("../../config/prisma.js", () => ({
  default: {
    $queryRaw: mockQueryRaw,
  },
}));

jest.unstable_mockModule("../../utils/date.js", () => ({
  getDataHarian: mockGetDataHarian,
}));

// Sesuaikan path ini dengan lokasi controller kamu.
const { getTotalDataHarian } = await import(
  "../../controllers/totalPasienHarian.controller"
);

describe("getTotalDataHarian", () => {
  let req;
  let res;

  beforeEach(() => {
    jest.clearAllMocks();

    req = {
      query: {
        tanggal: "2026-10-24",
      },
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    mockGetDataHarian.mockReturnValue({
      start: new Date("2026-10-24T00:00:00"),
      end: new Date("2026-10-25T00:00:00"),
    });

    // Membuat hasil mock berdasarkan alias pada setiap query SQL.
    mockQueryRaw.mockImplementation((strings) => {
      const sql = strings.join(" ");

      const aliases = [
        ...sql.matchAll(/\bAS\s+([a-z_]+)/gi),
      ].map((match) => match[1]);

      const result = {};

      for (const alias of aliases) {
        result[alias] = "10";
      }

      // Nilai khusus untuk menguji ringkasan farmasi.
      if (aliases.includes("total_resep")) {
        result.total_resep = "8";
        result.total_resep_rawat_jalan = "5";
        result.total_resep_rawat_inap = "3";
      }

      return Promise.resolve([result]);
    });
  });

  test("berhasil mengembalikan HTTP 200 dan data dashboard", async () => {
    await getTotalDataHarian(req, res);

    expect(res.status).toHaveBeenCalledWith(200);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: true,
        data: expect.objectContaining({
          pasien: expect.objectContaining({
            total_pasien: 10,
          }),
          farmasi: {
            total_farmasi: 8,
            total_farmasi_rawat_jalan: 5,
            total_farmasi_rawat_inap: 3,
          },
          ringkasan: expect.objectContaining({
            total_ralan: 10,
            total_ranap: 10,
            total_igd: 10,
          }),
          laboratorium: expect.objectContaining({
            total_laboratorium_ralan: 10,
            total_laboratorium_ranap: 10,
          }),
        }),
      })
    );

    expect(mockQueryRaw).toHaveBeenCalledTimes(38);
  });

  test("menggunakan tanggal dari req.query", async () => {
    await getTotalDataHarian(req, res);

    expect(mockGetDataHarian).toHaveBeenCalledWith("2026-10-24");
  });

  test("mengubah hasil query menjadi Number", async () => {
    await getTotalDataHarian(req, res);

    const response = res.json.mock.calls[0][0];

    expect(typeof response.data.pasien.total_pasien).toBe("number");
    expect(response.data.pasien.total_pasien).toBe(10);

    expect(typeof response.data.farmasi.total_farmasi).toBe("number");
    expect(response.data.farmasi.total_farmasi).toBe(8);
  });

  test("mengembalikan nilai 0 jika hasil agregasi null", async () => {
    mockQueryRaw.mockImplementation((strings) => {
      const sql = strings.join(" ");

      const aliases = [
        ...sql.matchAll(/\bAS\s+([a-z_]+)/gi),
      ].map((match) => match[1]);

      return Promise.resolve([
        Object.fromEntries(aliases.map((alias) => [alias, null])),
      ]);
    });

    await getTotalDataHarian(req, res);

    expect(res.status).toHaveBeenCalledWith(200);

    const response = res.json.mock.calls[0][0];

    expect(response.data.pasien.total_pasien).toBe(0);
    expect(response.data.farmasi.total_farmasi).toBe(0);
    expect(response.data.farmasi.total_farmasi_rawat_jalan).toBe(0);
    expect(response.data.farmasi.total_farmasi_rawat_inap).toBe(0);
  });

  test("mengembalikan HTTP 500 jika query database gagal", async () => {
    mockQueryRaw.mockRejectedValue(new Error("Database error"));

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    try {
      await getTotalDataHarian(req, res);

      expect(res.status).toHaveBeenCalledWith(500);

      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: "Gagal mengambil total seluruh data harian",
      });
    } finally {
      consoleError.mockRestore();
    }
  });
});

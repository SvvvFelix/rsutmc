
import { jest, describe, test, expect, beforeEach, afterEach } from "@jest/globals";

jest.unstable_mockModule("../../config/prisma.js", () => ({
  default: {
    $queryRaw: jest.fn(),
  },
}));

jest.unstable_mockModule("../../utils/date.js", () => ({
  getDataHarian: jest.fn(() => ({
    start: new Date("2026-10-19T00:00:00"),
    end: new Date("2026-10-20T00:00:00"),
  })),
}));

const { default: prisma } = await import("../../config/prisma.js");
const { getTotalDataHarian } = await import("../../controllers/totalPasienHarian.controller.js");

describe("getTotalDataHarian", () => {
  let req;
  let res;
  let consoleErrorSpy;

  beforeEach(() => {
    jest.clearAllMocks();

    req = {};

    res = {
      status: jest.fn(),
      json: jest.fn(),
    };

    res.status.mockReturnValue(res);
    res.json.mockReturnValue(res);

    consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  test("mengembalikan status 200 dan struktur response yang benar", async () => {
    // Mengambil alias COUNT dari setiap query SQL.
    prisma.$queryRaw.mockImplementation(async (strings) => {
      const sql = strings.join("?");
      const alias = sql.match(/\bAS\s+(\w+)/i)?.[1];

      return [{ [alias]: 5n }];
    });

    await getTotalDataHarian(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledTimes(1);

    const body = res.json.mock.calls[0][0];

    expect(body.success).toBe(true);
    expect(body.data).toHaveProperty("pasien");
    expect(body.data).toHaveProperty("ringkasan");
    expect(body.data).toHaveProperty("laboratorium");

    expect(body.data.pasien.total_pasien).toBe(5);
    expect(body.data.ringkasan.total_ralan).toBe(5);
    expect(body.data.laboratorium.total_laboratorium_ralan).toBe(5);

    // Hasil BigInt dari database harus dikonversi ke Number.
    expect(typeof body.data.pasien.total_pasien).toBe("number");
  });

  test("mengembalikan angka 0 ketika hasil query kosong", async () => {
    prisma.$queryRaw.mockResolvedValue([]);

    await getTotalDataHarian(req, res);

    expect(res.status).toHaveBeenCalledWith(200);

    const body = res.json.mock.calls[0][0];

    expect(body.success).toBe(true);
    expect(body.data.pasien.total_pasien).toBe(0);
    expect(body.data.ringkasan.total_ranap).toBe(0);
    expect(body.data.laboratorium.total_laboratorium_pa).toBe(0);
  });

  test("mengembalikan angka 0 ketika nilai COUNT adalah null", async () => {
    prisma.$queryRaw.mockImplementation(async (strings) => {
      const sql = strings.join("?");
      const alias = sql.match(/\bAS\s+(\w+)/i)?.[1];

      return [{ [alias]: null }];
    });

    await getTotalDataHarian(req, res);

    const body = res.json.mock.calls[0][0];

    expect(res.status).toHaveBeenCalledWith(200);
    expect(body.data.pasien.total_pasien).toBe(0);
    expect(body.data.pasien.total_pasien_baru).toBe(0);
  });

  test("mengembalikan status 500 ketika query database gagal", async () => {
    prisma.$queryRaw.mockRejectedValue(
      new Error("Database connection failed")
    );

    await getTotalDataHarian(req, res);

    expect(res.status).toHaveBeenCalledWith(500);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Gagal mengambil total seluruh data harian",
    });

    expect(consoleErrorSpy).toHaveBeenCalled();
  });
});

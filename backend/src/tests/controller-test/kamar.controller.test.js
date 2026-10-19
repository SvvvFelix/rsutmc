import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from "@jest/globals";

const mockResult = jest.fn();

jest.unstable_mockModule("../../services/kamar.service.js", () => ({
  KamarService: class {
    result(...args) {
      return mockResult(...args);
    }
  },
}));

const { kamarController } = await import(
  "../../controllers/kamar.controller.js"
);

describe("kamarController", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    jest.clearAllMocks();

    req = {};

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    next = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("mengembalikan status 200 dan data tempat tidur", async () => {
    const mockData = {
      ketersediaan_kamar: {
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
      },
      status_kamar: {
        kamar_dibersihkan: 2,
        kamar_dibooking: 1,
        kamar_diperbaiki: 1,
        message: [],
      },
    };

    mockResult.mockResolvedValue(mockData);

    await kamarController(req, res, next);

    expect(mockResult).toHaveBeenCalledTimes(1);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Berhasil mengambil data tempat tidur",
      data: mockData,
    });

    expect(next).not.toHaveBeenCalled();
  });

  test("mengembalikan response sukses ketika data kosong", async () => {
    const mockData = {
      ketersediaan_kamar: {
        kamar_tersedia: [],
        alert: [],
      },
      status_kamar: {
        kamar_dibersihkan: 0,
        kamar_dibooking: 0,
        kamar_diperbaiki: 0,
        message: [
          "Tidak ada kamar yang dibersihkan",
          "Tidak ada kamar yang dibooking",
          "Tidak ada kamar yang diperbaiki",
        ],
      },
    };

    mockResult.mockResolvedValue(mockData);

    await kamarController(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Berhasil mengambil data tempat tidur",
      data: mockData,
    });

    expect(next).not.toHaveBeenCalled();
  });

  test("meneruskan error ke next ketika service gagal", async () => {
    const error = new Error("Database connection failed");

    mockResult.mockRejectedValue(error);

    await kamarController(req, res, next);

    expect(mockResult).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(error);

    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });
});
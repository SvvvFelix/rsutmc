import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from "@jest/globals";

const mockStation = jest.fn();

jest.unstable_mockModule("../../services/poli.service.js", () => ({
  StationPasien: class {
    station(...args) {
      return mockStation(...args);
    }
  },
}));

const { poliController } = await import(
  "../../controllers/poli.controller.js"
);

describe("poliController", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    jest.clearAllMocks();

    req = {
      query: {},
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    next = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("mengembalikan status 200 dan data poli", async () => {
    const mockData = {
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
    };

    req.query.tanggal = "2026-10-19";
    mockStation.mockResolvedValue(mockData);

    await poliController(req, res, next);

    expect(mockStation).toHaveBeenCalledWith("2026-10-19");
    expect(mockStation).toHaveBeenCalledTimes(1);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Berhasil ambil data poli",
      data: mockData,
    });

    expect(next).not.toHaveBeenCalled();
  });

  test("meneruskan undefined ketika query tanggal tidak diberikan", async () => {
    const mockData = {
      poli: {
        ringkasan_poli: [],
        alertMessage: [],
      },
    };

    mockStation.mockResolvedValue(mockData);

    await poliController(req, res, next);

    expect(mockStation).toHaveBeenCalledWith(undefined);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Berhasil ambil data poli",
      data: mockData,
    });
  });

  test("meneruskan error ke next ketika service gagal", async () => {
    const error = new Error("Database connection failed");

    req.query.tanggal = "2026-10-19";
    mockStation.mockRejectedValue(error);

    await poliController(req, res, next);

    expect(mockStation).toHaveBeenCalledWith("2026-10-19");
    expect(next).toHaveBeenCalledWith(error);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  test("tetap mengembalikan data ketika service menghasilkan array kosong", async () => {
    const mockData = {
      poli: {
        ringkasan_poli: [],
        alertMessage: [],
      },
    };

    mockStation.mockResolvedValue(mockData);

    await poliController(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Berhasil ambil data poli",
      data: mockData,
    });
    expect(next).not.toHaveBeenCalled();
  });
});
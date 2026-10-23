
import {
    describe,
    it,
    expect,
    afterEach,
    jest,
} from "@jest/globals";

import { dateBulanan } from "../../utils/dateBulanan.js";

describe("dateBulanan", () => {
    afterEach(() => {
        jest.useRealTimers();
    });

    it("menghasilkan awal dan akhir Oktober 2026", () => {
        const { monthStart, monthEnd } = dateBulanan(
            "2026-10-23"
        );

        expect(monthStart.getFullYear()).toBe(2026);
        expect(monthStart.getMonth()).toBe(9);
        expect(monthStart.getDate()).toBe(1);
        expect(monthStart.getHours()).toBe(0);
        expect(monthStart.getMinutes()).toBe(0);
        expect(monthStart.getSeconds()).toBe(0);
        expect(monthStart.getMilliseconds()).toBe(0);

        expect(monthEnd.getFullYear()).toBe(2026);
        expect(monthEnd.getMonth()).toBe(9);
        expect(monthEnd.getDate()).toBe(31);
        expect(monthEnd.getHours()).toBe(23);
        expect(monthEnd.getMinutes()).toBe(59);
        expect(monthEnd.getSeconds()).toBe(59);
        expect(monthEnd.getMilliseconds()).toBe(999);
    });

    it("menghasilkan Februari dengan 28 hari pada tahun biasa", () => {
        const { monthStart, monthEnd } = dateBulanan(
            "2025-02-15"
        );

        expect(monthStart.getFullYear()).toBe(2025);
        expect(monthStart.getMonth()).toBe(1);
        expect(monthStart.getDate()).toBe(1);

        expect(monthEnd.getMonth()).toBe(1);
        expect(monthEnd.getDate()).toBe(28);
        expect(monthEnd.getHours()).toBe(23);
        expect(monthEnd.getMilliseconds()).toBe(999);
    });

    it("menghasilkan Februari dengan 29 hari pada tahun kabisat", () => {
        const { monthStart, monthEnd } = dateBulanan(
            "2024-02-15"
        );

        expect(monthStart.getMonth()).toBe(1);
        expect(monthStart.getDate()).toBe(1);

        expect(monthEnd.getMonth()).toBe(1);
        expect(monthEnd.getDate()).toBe(29);
        expect(monthEnd.getHours()).toBe(23);
        expect(monthEnd.getMilliseconds()).toBe(999);
    });

    it("menangani pergantian tahun pada bulan Desember", () => {
        const { monthStart, monthEnd } = dateBulanan(
            "2026-12-15"
        );

        expect(monthStart.getFullYear()).toBe(2026);
        expect(monthStart.getMonth()).toBe(11);
        expect(monthStart.getDate()).toBe(1);

        expect(monthEnd.getFullYear()).toBe(2026);
        expect(monthEnd.getMonth()).toBe(11);
        expect(monthEnd.getDate()).toBe(31);
    });

    it("menggunakan bulan berjalan jika tanggal null", () => {
        jest.useFakeTimers();

        jest.setSystemTime(
            new Date(2026, 9, 23, 12, 0, 0)
        );

        const { monthStart, monthEnd } = dateBulanan(null);

        expect(monthStart.getFullYear()).toBe(2026);
        expect(monthStart.getMonth()).toBe(9);
        expect(monthStart.getDate()).toBe(1);

        expect(monthEnd.getFullYear()).toBe(2026);
        expect(monthEnd.getMonth()).toBe(9);
        expect(monthEnd.getDate()).toBe(31);
    });

    it("menggunakan bulan berjalan jika tanggal tidak diberikan", () => {
        jest.useFakeTimers();

        jest.setSystemTime(
            new Date(2026, 0, 15, 12, 0, 0)
        );

        const { monthStart, monthEnd } = dateBulanan();

        expect(monthStart.getFullYear()).toBe(2026);
        expect(monthStart.getMonth()).toBe(0);
        expect(monthStart.getDate()).toBe(1);

        expect(monthEnd.getFullYear()).toBe(2026);
        expect(monthEnd.getMonth()).toBe(0);
        expect(monthEnd.getDate()).toBe(31);
    });

    it("mengembalikan objek dengan monthStart dan monthEnd", () => {
        const result = dateBulanan("2026-10-23");

        expect(result).toHaveProperty("monthStart");
        expect(result).toHaveProperty("monthEnd");
        expect(result.monthStart).toBeInstanceOf(Date);
        expect(result.monthEnd).toBeInstanceOf(Date);
    });
});

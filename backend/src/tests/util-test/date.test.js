import { describe, expect, test, jest, afterEach } from "@jest/globals";
import { getDataHarian } from "../../utils/date.js";

describe("getDataHarian", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  test("menghasilkan start dan end untuk tanggal yang diberikan", () => {
    const { start, end } = getDataHarian("2026-10-19");

    expect(start).toBeInstanceOf(Date);
    expect(end).toBeInstanceOf(Date);

    expect(start.getFullYear()).toBe(2026);
    expect(start.getMonth()).toBe(9); // Oktober, indeks bulan dimulai dari 0
    expect(start.getDate()).toBe(19);

    expect(start.getHours()).toBe(0);
    expect(start.getMinutes()).toBe(0);
    expect(start.getSeconds()).toBe(0);
    expect(start.getMilliseconds()).toBe(0);

    expect(end.getFullYear()).toBe(2026);
    expect(end.getMonth()).toBe(9);
    expect(end.getDate()).toBe(19);

    expect(end.getHours()).toBe(23);
    expect(end.getMinutes()).toBe(59);
    expect(end.getSeconds()).toBe(59);
    expect(end.getMilliseconds()).toBe(999);
  });

  test("menggunakan tanggal hari ini jika dateStr tidak diberikan", () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 9, 19, 14, 30, 0));

    const { start, end } = getDataHarian();

    expect(start.getFullYear()).toBe(2026);
    expect(start.getMonth()).toBe(9);
    expect(start.getDate()).toBe(19);

    expect(start.getHours()).toBe(0);
    expect(start.getMinutes()).toBe(0);
    expect(start.getSeconds()).toBe(0);
    expect(start.getMilliseconds()).toBe(0);

    expect(end.getHours()).toBe(23);
    expect(end.getMinutes()).toBe(59);
    expect(end.getSeconds()).toBe(59);
    expect(end.getMilliseconds()).toBe(999);
  });

  test("menghasilkan rentang tanggal yang benar saat berganti bulan", () => {
    const { start, end } = getDataHarian("2026-10-31");

    expect(start.getDate()).toBe(31);
    expect(start.getMonth()).toBe(9);

    expect(end.getDate()).toBe(31);
    expect(end.getMonth()).toBe(9);
    expect(end.getHours()).toBe(23);
    expect(end.getMilliseconds()).toBe(999);
  });

  test("menghasilkan rentang tanggal yang benar saat berganti tahun", () => {
    const { start, end } = getDataHarian("2026-12-31");

    expect(start.getFullYear()).toBe(2026);
    expect(start.getMonth()).toBe(11);
    expect(start.getDate()).toBe(31);

    expect(end.getFullYear()).toBe(2026);
    expect(end.getMonth()).toBe(11);
    expect(end.getDate()).toBe(31);
  });

  test("mendukung tanggal 29 Februari pada tahun kabisat", () => {
    const { start, end } = getDataHarian("2028-02-29");

    expect(start.getFullYear()).toBe(2028);
    expect(start.getMonth()).toBe(1);
    expect(start.getDate()).toBe(29);

    expect(end.getDate()).toBe(29);
    expect(end.getHours()).toBe(23);
    expect(end.getMinutes()).toBe(59);
    expect(end.getSeconds()).toBe(59);
    expect(end.getMilliseconds()).toBe(999);
  });

  test("menghasilkan rentang waktu sepanjang satu hari pada tanggal biasa", () => {
    const { start, end } = getDataHarian("2026-10-19");

    expect(end.getTime() - start.getTime()).toBe(
      24 * 60 * 60 * 1000 - 1
    );
  });

  test("tidak mengubah objek Date yang dikembalikan secara bersamaan", () => {
    const { start, end } = getDataHarian("2026-10-19");

    expect(start).not.toBe(end);
  });
});
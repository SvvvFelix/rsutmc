
import { describe, test, expect } from "@jest/globals";
import { getDataHarianPendapatan } from "../../utils/dateForPrismaOrm.js";

describe("getDataHarianPendapatan", () => {
    test("mengembalikan batas awal dan akhir tanggal", () => {
        const { start, end } = getDataHarianPendapatan("2026-10-29");

        expect(start.toISOString()).toBe("2026-10-29T00:00:00.000Z");
        expect(end.toISOString()).toBe("2026-10-30T00:00:00.000Z");
    });

    test("batas akhir adalah awal hari berikutnya", () => {
        const { start, end } = getDataHarianPendapatan("2026-10-31");

        expect(start.getTime()).toBe(Date.UTC(2026, 9, 31));
        expect(end.getTime()).toBe(Date.UTC(2026, 10, 1));
    });

    test("melempar error jika format tanggal salah", () => {
        expect(() => getDataHarianPendapatan("29-10-2026"))
            .toThrow("Format tanggal harus YYYY-MM-DD");
    });

    test("melempar error jika format tanggal bukan YYYY-MM-DD", () => {
        expect(() => getDataHarianPendapatan("2026/10/29"))
            .toThrow("Format tanggal harus YYYY-MM-DD");
    });

    test("menerima tanggal tanpa leading zero? tidak", () => {
        expect(() => getDataHarianPendapatan("2026-1-09"))
            .toThrow("Format tanggal harus YYYY-MM-DD");
    });
});

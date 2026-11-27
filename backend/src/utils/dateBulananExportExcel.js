export const dateRangeExcel = (bulan) => {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(bulan ?? "")) {
        throw new Error("Format bulan tidak valid");
    }

    const [year, month] = bulan.split("-").map(Number);
    const pad = (n) => String(n).padStart(2, "0");

    const nextYear = month === 12 ? year + 1 : year;
    const nextMonth = month === 12 ? 1 : month + 1;

    return {
        monthStart: `${year}-${pad(month)}-01`,       // "2026-11-01"
        monthEnd: `${nextYear}-${pad(nextMonth)}-01`, // "2026-12-01" (eksklusif)
    };
};
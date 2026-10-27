
export const getDataHarianPendapatan = (tanggal = null) => {
    const dateString = tanggal ?? new Date().toLocaleDateString("en-CA", {
        timeZone: "Asia/Makassar",
    });

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);

    if (!match) {
        throw new Error("Format tanggal harus YYYY-MM-DD");
    }

    const [, year, month, day] = match;

    const start = new Date(
        Date.UTC(
            Number(year),
            Number(month) - 1,
            Number(day)
        )
    );

    const end = new Date(
        Date.UTC(
            Number(year),
            Number(month) - 1,
            Number(day) + 1
        )
    );

    return { start, end };
};

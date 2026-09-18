const TIMEZONE_OFFSET = "+08:00";

const getTodayWITA = () => {
    const formatter = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Makassar",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });

    return formatter.format(new Date());
};


export const getDataHarian = (dateStr = null) => {

    const date = dateStr || getTodayWITA();

    const start = new Date(
        `${date}T00:00:00${TIMEZONE_OFFSET}`
    );

    const end = new Date(
        `${date}T23:59:59.999${TIMEZONE_OFFSET}`
    );

    return {
        start,
        end
    };
};


export const getDataBulanan = (dateStr = null) => {

    const date = dateStr || getTodayWITA();

    const [year, month] = date.split("-").map(Number);

    const monthStart = new Date(
        `${year}-${String(month).padStart(2, "0")}-01T00:00:00${TIMEZONE_OFFSET}`
    );

    const nextMonth = month === 12
        ? `${year + 1}-01`
        : `${year}-${String(month + 1).padStart(2, "0")}`;

    const monthEnd = new Date(
        `${nextMonth}-01T00:00:00${TIMEZONE_OFFSET}`
    );

    monthEnd.setMilliseconds(
        monthEnd.getMilliseconds() - 1
    );

    return {
        monthStart,
        monthEnd
    };
};
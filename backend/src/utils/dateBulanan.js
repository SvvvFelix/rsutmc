export const dateBulanan = (dateStr = null) => {

    const selectedDate = dateStr
        ? new Date(dateStr)
        : new Date();

    const monthStart = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        1
    );

    monthStart.setHours(0, 0, 0, 0);

    const monthEnd = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth() + 1,
        0
    );

    monthEnd.setHours(23, 59, 59, 999);


    return {
        monthStart,
        monthEnd
    };
};
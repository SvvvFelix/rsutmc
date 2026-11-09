export const getExpiredRange3Month = () => {
    const today = new Date();

    const start = new Date(today);
    start.setHours(0, 0, 0, 0);

    const end = new Date(today);
    end.setMonth(end.getMonth() + 3);
    end.setHours(23, 59, 59, 999);

    return {
        start,
        end,
    };
};
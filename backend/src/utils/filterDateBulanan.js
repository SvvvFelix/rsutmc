const parseTanggal = (value) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? "");
  if (!m) return null;

  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
};

export const getRentangTanggal = (startStr, endStr) => {
  const start = parseTanggal(startStr);
  const endDay = parseTanggal(endStr);

  if (!start || !endDay) return null;

  const end = new Date(
    endDay.getFullYear(),
    endDay.getMonth(),
    endDay.getDate() + 1
  );

  return { start, end };
};
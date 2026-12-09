const WIB_OFFSET_MS = 7 * 60 * 60 * 1000

export function dateBulanBerjalan(now = new Date()) {
  const wib = new Date(now.getTime() + WIB_OFFSET_MS)

  const y = wib.getUTCFullYear()
  const m = wib.getUTCMonth()
  const d = wib.getUTCDate()

  return {
    monthStart: new Date(Date.UTC(y, m, 1)),
    monthEnd: new Date(Date.UTC(y, m, d + 1)), // besok 00:00, sehingga hari ini ikut terhitung
  }
}
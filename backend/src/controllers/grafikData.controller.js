import prisma from "../config/prisma.js";
import { grafikDate } from "../utils/grafik_date.js";

export const chart = async (req, res) => {
  try {

    const {tanggal} = req.query

    const { todayStart, todayEnd, sevenDaysAgo } = grafikDate(tanggal);

    const pasienChart = await prisma.regPeriksa.findMany({
      where: {
        tgl_registrasi: {
          gte: sevenDaysAgo,
          lte: todayEnd,
        },
        stts: {
          not: "Batal",
        },
      },
      orderBy: {
        tgl_registrasi: "asc",
      },
    });

    const grouped = {};
    pasienChart.forEach((item) => {
      const date = item.tgl_registrasi.toLocaleDateString("sv-SE");

      if (!grouped[date]) {
        grouped[date] = 0;
      }
      grouped[date]++;
    });

    const chartData = Object.entries(grouped).map(([date, total]) => ({
      date,
      total,
    }));

    const totalToday = pasienChart.filter((item) => {
      return (
        item.tgl_registrasi >= todayStart && item.tgl_registrasi <= todayEnd
      );
    }).length;
    return res.status(200).json({
      success: true,
      message: "Berhasil ambil data grafik",
      totalToday,

      data: chartData,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Gagal mengambil data grafik",
    });
  }
};

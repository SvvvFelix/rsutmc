import prisma from "../config/prisma.js";
import { getDataHarian } from "../utils/dateForPrismaQueryRaw.js";

export const getTotalDataHarian = async (req, res) => {
  try {

    const {tanggal} = req.query

    const { start, end } = getDataHarian(tanggal);

    const [
      dataPasien,
      dataPasienDiperiksa,
      dataPasienBelumDiperiksa,
      dataPasienDirujuk,
      dataPasienPulangPaksa,
      dataPasienMeninggal,
      dataPasienBatalPeriksa,
      dataPasienLama,
      dataPasienBaru,
      dataBayarPasien,
      dataBelumBayarPasien,
      dataRalan,
      dataRanap,
      dataIgd,
      dataFarmasi,
      dataOperasi,
      dataLabRalan,
      dataLabRanap,
      dataLabPa,
      dataLabPk,
      dataLabMb,
      dataGawatDarurat,
      dataPenyakitDalam,
      dataPediatriAnak,
      dataBedah,
      dataKandunganKebidanan,
      dataNeurologiSaraf,
      dataJantungPembuluhDarah,
      dataRehabilitasiMedik,
      dataKulitKelamin,
      dataThtKl,
      dataMata,
      dataGeriatri,
      dataOrthopedi,
      dataUrologi,
      dataGigiMulut,
      dataTbDots,
      dataVct,
      dataUmumMcu,
    ] = await Promise.all([
      prisma.$queryRaw`
        SELECT COUNT(*) AS total_pasien
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_diperiksa
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND stts = 'Sudah'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_belum_diperiksa
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND stts = 'Belum'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_dirujuk
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND stts = 'Dirujuk'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_pulang_paksa
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND stts = 'Pulang_Paksa'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_meninggal
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND stts = 'Meninggal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_batal_periksa
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts = 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_pasien_lama
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND stts_daftar = 'Lama'
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_pasien_baru
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND stts_daftar = 'Baru'
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_bayar_pasien
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND status_bayar = 'Sudah Bayar'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_belum_bayar_pasien
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND stts != 'Batal'
        AND status_bayar = 'Belum Bayar'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_ralan
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND status_lanjut = 'Ralan'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_ranap
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND status_lanjut = 'Ranap'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_igd
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'IGDK'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT
        COUNT(*) AS total_resep,
        SUM(
            CASE
                WHEN ro.status = 'ralan'
                THEN 1
                ELSE 0
            END
        ) AS total_resep_rawat_jalan,

        SUM(
            CASE
                WHEN ro.status = 'ranap'
                THEN 1
                ELSE 0
            END
        ) AS total_resep_rawat_inap

        FROM resep_obat ro

        INNER JOIN reg_periksa r
        ON ro.no_rawat = r.no_rawat

        WHERE r.tgl_registrasi >= ${start}
        AND r.tgl_registrasi < ${end}
        AND r.stts_daftar IN ('Lama','Baru')
        `,

        prisma.$queryRaw`
            SELECT
                d.nm_dokter,
                bo.kd_ruang_ok,
                COUNT(*) AS total_operasi,

                SUM(
                    CASE
                        WHEN bo.status = 'Menunggu' THEN 1
                        ELSE 0
                    END
                ) AS proses_menunggu,

                SUM(
                    CASE
                        WHEN bo.status = 'Proses Operasi' THEN 1
                        ELSE 0
                    END
                ) AS proses_operasi,

                SUM(
                    CASE
                        WHEN bo.status = 'Selesai' THEN 1
                        ELSE 0
                    END
                ) AS proses_selesai

            FROM booking_operasi bo

            INNER JOIN reg_periksa r
                ON bo.no_rawat = r.no_rawat

            INNER JOIN dokter d
                ON bo.kd_dokter = d.kd_dokter

            LEFT JOIN operasi o
            ON bo.no_rawat = o.no_rawat

            WHERE
                r.tgl_registrasi >= ${start}
                AND r.tgl_registrasi < ${end}
                AND r.stts != 'Batal'
                AND r.stts_daftar IN ('Lama', 'Baru')
                AND bo.kd_ruang_ok IS NOT NULL

            GROUP BY
                d.nm_dokter,
                bo.kd_ruang_ok

            ORDER BY bo.kd_ruang_ok
        `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_laboratorium_ralan
        FROM periksa_lab
        WHERE tgl_periksa >= ${start}
        AND tgl_periksa < ${end}
        AND status = 'Ralan'
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_laboratorium_ranap
        FROM periksa_lab
        WHERE tgl_periksa >= ${start}
        AND tgl_periksa < ${end}
        AND status = 'Ranap'
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_laboratorium_pa
        FROM periksa_lab
        WHERE tgl_periksa >= ${start}
        AND tgl_periksa < ${end}
        AND kategori = 'PA'
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_laboratorium_pk
        FROM periksa_lab
        WHERE tgl_periksa >= ${start}
        AND tgl_periksa < ${end}
        AND kategori = 'PK'
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_laboratorium_mb
        FROM periksa_lab
        WHERE tgl_periksa >= ${start}
        AND tgl_periksa < ${end}
        AND kategori = 'MB'
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_gawat_darurat
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0001'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_penyakit_dalam
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0002'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_pediatri_anak
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0003'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,



      prisma.$queryRaw`
        SELECT COUNT(*) AS total_bedah
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0004'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_kandungan_kebidanan
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0005'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,



      prisma.$queryRaw`
        SELECT COUNT(*) AS total_neurologi_saraf
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0006'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_jantung_pembuluh_darah
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0007'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_rehabilitasi_medik
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0008'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_kulit_kelamin
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0009'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,



      prisma.$queryRaw`
        SELECT COUNT(*) AS total_tht_kl
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0010'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_mata
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0011'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,



      prisma.$queryRaw`
        SELECT COUNT(*) AS total_geriatri
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0012'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_orthopedi
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0013'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_urologi
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0014'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_gigi_mulut
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0015'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_tb_dots
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0016'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,

      prisma.$queryRaw`
        SELECT COUNT(*) AS total_vct
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0017'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,


      prisma.$queryRaw`
        SELECT COUNT(*) AS total_umum_mcu
        FROM reg_periksa
        WHERE tgl_registrasi >= ${start}
        AND tgl_registrasi < ${end}
        AND kd_poli = 'U0020'
        AND stts != 'Batal'
        AND stts_daftar IN ('Lama', 'Baru')
      `,
    ]);



    const totalPasien = Number(
      dataPasien[0]?.total_pasien ?? 0,
    );

    const totalPasienDiperiksa = Number(
      dataPasienDiperiksa[0]?.total_diperiksa ?? 0,
    );

    const totalPasienBelumDiperiksa = Number(
      dataPasienBelumDiperiksa[0]?.total_belum_diperiksa ?? 0,
    );

    const totalPasienDirujuk = Number(
      dataPasienDirujuk[0]?.total_dirujuk ?? 0,
    );

    const totalPasienPulangPaksa = Number(
      dataPasienPulangPaksa[0]?.total_pulang_paksa ?? 0,
    );

    const totalPasienMeninggal = Number(
      dataPasienMeninggal[0]?.total_meninggal ?? 0,
    );

    const totalPasienBatalPeriksa = Number(
      dataPasienBatalPeriksa[0]?.total_batal_periksa ?? 0,
    );

    const totalPasienLama = Number(
      dataPasienLama[0]?.total_pasien_lama ?? 0,
    );

    const totalPasienBaru = Number(
      dataPasienBaru[0]?.total_pasien_baru ?? 0,
    );

    const totalBayarPasien = Number(
      dataBayarPasien[0]?.total_bayar_pasien ?? 0,
    );

    const totalBelumBayarPasien = Number(
      dataBelumBayarPasien[0]?.total_belum_bayar_pasien ?? 0,
    );

    const totalRalan = Number(
      dataRalan[0]?.total_ralan ?? 0,
    );

    const totalRanap = Number(
      dataRanap[0]?.total_ranap ?? 0,
    );

    const totalIgd = Number(
      dataIgd[0]?.total_igd ?? 0,
    );

    const totalFarmasi = Number(dataFarmasi[0]?.total_resep ?? 0)
    const totalFarmasiRawatjalan = Number(dataFarmasi[0]?.total_resep_rawat_jalan ?? 0)
    const totalFarmasiRawatInap = Number(dataFarmasi[0]?.total_resep_rawat_inap ?? 0)

    const totalOperasi = Number(dataOperasi[0]?.total_operasi ?? 0)
    const totalOperasiMenunggu = Number(dataOperasi[0]?.proses_menunggu ?? 0)
    const totalOperasiBerlangsung = Number(dataOperasi[0]?.proses_operasi ?? 0)
    const totalOperasiSelesai = Number(dataOperasi[0]?.proses_selesai ?? 0)

    const totalLabRalan = Number(
      dataLabRalan[0]?.total_laboratorium_ralan ?? 0,
    );

    const totalLabRanap = Number(
      dataLabRanap[0]?.total_laboratorium_ranap ?? 0,
    );

    const totalLabPa = Number(
      dataLabPa[0]?.total_laboratorium_pa ?? 0,
    );

    const totalLabPk = Number(
      dataLabPk[0]?.total_laboratorium_pk ?? 0,
    );

    const totalLabMb = Number(
      dataLabMb[0]?.total_laboratorium_mb ?? 0,
    );

    const totalGawatDarurat = Number(
      dataGawatDarurat[0]?.total_gawat_darurat ?? 0,
    );


    const totalPenyakitDalam = Number(
      dataPenyakitDalam[0]?.total_penyakit_dalam ?? 0,
    );

    const totalPediatriAnak = Number(
      dataPediatriAnak[0]?.total_pediatri_anak ?? 0,
    );

    const totalBedah = Number(
      dataBedah[0]?.total_bedah ?? 0,
    );

    const totalKandunganKebidanan = Number(
      dataKandunganKebidanan[0]?.total_kandungan_kebidanan ?? 0,
    );

    const totalNeurologiSaraf = Number(
      dataNeurologiSaraf[0]?.total_neurologi_saraf ?? 0,
    );

    const totalJantungPembuluhDarah = Number(
      dataJantungPembuluhDarah[0]?.total_jantung_pembuluh_darah ?? 0,
    );

    const totalRehabilitasiMedik = Number(
      dataRehabilitasiMedik[0]?.total_rehabilitasi_medik ?? 0,
    );

    const totalKulitKelamin = Number(
      dataKulitKelamin[0]?.total_kulit_kelamin ?? 0,
    );

    const totalThtKl = Number(
      dataThtKl[0]?.total_tht_kl ?? 0,
    );

    const totalMata = Number(
      dataMata[0]?.total_mata ?? 0,
    );

    const totalGeriatri = Number(
      dataGeriatri[0]?.total_geriatri ?? 0,
    );

    const totalOrthopedi = Number(
      dataOrthopedi[0]?.total_orthopedi ?? 0,
    );

    const totalUrologi = Number(
      dataUrologi[0]?.total_urologi ?? 0,
    );

    const totalGigiMulut = Number(
      dataGigiMulut[0]?.total_gigi_mulut ?? 0,
    );

    const totalTbDots = Number(
      dataTbDots[0]?.total_tb_dots ?? 0,
    );

    const totalVct = Number(
      dataVct[0]?.total_vct ?? 0,
    );

    const totalUmumMcu = Number(
      dataUmumMcu[0]?.total_umum_mcu ?? 0,
    );


    return res.status(200).json({
      success: true,

      data: {
        pasien: {
          total_pasien: totalPasien,
          total_pasien_lama: totalPasienLama,
          total_pasien_baru: totalPasienBaru,
          total_bayar_pasien: totalBayarPasien,
          total_belum_bayar_pasien: totalBelumBayarPasien,
          total_pasien_diperiksa: totalPasienDiperiksa,
          total_pasien_belum_diperiksa: totalPasienBelumDiperiksa,
          total_pasien_dirujuk: totalPasienDirujuk,
          total_pasien_pulang_paksa: totalPasienPulangPaksa,
          total_pasien_meninggal: totalPasienMeninggal,
          total_pasien_batal_periksa: totalPasienBatalPeriksa,
        },

        farmasi: {
          total_farmasi: totalFarmasi,
          total_farmasi_rawat_jalan: totalFarmasiRawatjalan,
          total_farmasi_rawat_inap: totalFarmasiRawatInap,
        },

        Bedah: {
          total_operasi: totalOperasi,
          total_antrian_operasi: totalOperasiMenunggu,
          total_operasi_berlangsung: totalOperasiBerlangsung,
          total_operasi_selesai: totalOperasiSelesai,
        },

        ringkasan: {
          total_ralan: totalRalan,
          total_ranap: totalRanap,
          total_igd: totalIgd,
          total_gawat_darurat: totalGawatDarurat,
        },

        laboratorium: {
          total_laboratorium_ralan: totalLabRalan,
          total_laboratorium_ranap: totalLabRanap,
          total_laboratorium_pa: totalLabPa,
          total_laboratorium_pk: totalLabPk,
          total_laboratorium_mb: totalLabMb,
        },

        poli_Penyakit_Dalam: {
          total_penyakit_dalam: totalPenyakitDalam,
        },

        poli_Anak: {
          total_pediatri_anak: totalPediatriAnak,
        },

        poli_Bedah: {
          total_bedah: totalBedah,
        },

        poli_Kandungan_Kebidanan: {
          total_kandungan_kebidanan: totalKandunganKebidanan,
        },

        poli_Neurologi_Saraf: {
          total_neurologi_saraf: totalNeurologiSaraf,
        },

        poli_Jantung_Pembuluh_Darah: {
          total_jantung_pembuluh_darah: totalJantungPembuluhDarah,
        },

        poli_Rehabilitasi_Medik: {
          total_rehabilitasi_medik: totalRehabilitasiMedik,
        },

        poli_Kulit_Kelamin: {
          total_kulit_kelamin: totalKulitKelamin,
        },

        poli_Tht_Kl: {
          total_tht_kl: totalThtKl,
        },

        poli_Mata: {
          total_mata: totalMata,
        },

        poli_Geriatri: {
          total_geriatri: totalGeriatri,
        },

        poli_Orthopedi: {
          total_orthopedi: totalOrthopedi,
        },

        poli_Urologi: {
          total_urologi: totalUrologi,
        },

        poli_Gigi_Mulut: {
          total_gigi_mulut: totalGigiMulut,
        },

        poli_Tb_Dots: {
          total_tb_dots: totalTbDots,
        },

        poli_VCT: {
          total_vct: totalVct,
        },

        poli_Umum_Mcu: {
          total_umum_mcu: totalUmumMcu,
        },
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Gagal mengambil total seluruh data harian",
    });
  }
};
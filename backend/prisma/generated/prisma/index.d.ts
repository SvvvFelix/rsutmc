
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model booking_operasi
 * 
 */
export type booking_operasi = $Result.DefaultSelection<Prisma.$booking_operasiPayload>
/**
 * Model databarang
 * 
 */
export type databarang = $Result.DefaultSelection<Prisma.$databarangPayload>
/**
 * Model DataTriaseIgd
 * 
 */
export type DataTriaseIgd = $Result.DefaultSelection<Prisma.$DataTriaseIgdPayload>
/**
 * Model DetailNotaInap
 * 
 */
export type DetailNotaInap = $Result.DefaultSelection<Prisma.$DetailNotaInapPayload>
/**
 * Model DetailNotaJalan
 * 
 */
export type DetailNotaJalan = $Result.DefaultSelection<Prisma.$DetailNotaJalanPayload>
/**
 * Model dokter
 * 
 */
export type dokter = $Result.DefaultSelection<Prisma.$dokterPayload>
/**
 * Model Kamar
 * 
 */
export type Kamar = $Result.DefaultSelection<Prisma.$KamarPayload>
/**
 * Model Operasi
 * 
 */
export type Operasi = $Result.DefaultSelection<Prisma.$OperasiPayload>
/**
 * Model Opname
 * 
 */
export type Opname = $Result.DefaultSelection<Prisma.$OpnamePayload>
/**
 * Model PeriksaLab
 * 
 */
export type PeriksaLab = $Result.DefaultSelection<Prisma.$PeriksaLabPayload>
/**
 * Model Petugas
 * 
 */
export type Petugas = $Result.DefaultSelection<Prisma.$PetugasPayload>
/**
 * Model Poliklinik
 * 
 */
export type Poliklinik = $Result.DefaultSelection<Prisma.$PoliklinikPayload>
/**
 * Model RegPeriksa
 * 
 */
export type RegPeriksa = $Result.DefaultSelection<Prisma.$RegPeriksaPayload>
/**
 * Model ResepObat
 * 
 */
export type ResepObat = $Result.DefaultSelection<Prisma.$ResepObatPayload>
/**
 * Model RuangOk
 * 
 */
export type RuangOk = $Result.DefaultSelection<Prisma.$RuangOkPayload>
/**
 * Model TelaahFarmasi
 * 
 */
export type TelaahFarmasi = $Result.DefaultSelection<Prisma.$TelaahFarmasiPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const StatusBookingOperasi: {
  Menunggu: 'Menunggu',
  Proses_Operasi: 'Proses_Operasi',
  Selesai: 'Selesai'
};

export type StatusBookingOperasi = (typeof StatusBookingOperasi)[keyof typeof StatusBookingOperasi]


export const StatusBarang: {
  AKTIF: 'AKTIF',
  NONAKTIF: 'NONAKTIF'
};

export type StatusBarang = (typeof StatusBarang)[keyof typeof StatusBarang]


export const CaraMasuk: {
  Jalan: 'Jalan',
  Brankar: 'Brankar',
  Kursi_Roda: 'Kursi_Roda',
  Digendong: 'Digendong'
};

export type CaraMasuk = (typeof CaraMasuk)[keyof typeof CaraMasuk]


export const AlatTransportasi: {
  DASH: 'DASH',
  AGD: 'AGD',
  Sendiri: 'Sendiri',
  Swasta: 'Swasta'
};

export type AlatTransportasi = (typeof AlatTransportasi)[keyof typeof AlatTransportasi]


export const AlasanKedatangan: {
  Datang_Sendiri: 'Datang_Sendiri',
  Polisi: 'Polisi',
  Rujukan: 'Rujukan',
  Bidan: 'Bidan',
  Puskesmas: 'Puskesmas',
  Rumah_Sakit: 'Rumah_Sakit',
  Poliklinik: 'Poliklinik',
  Faskes_Lain: 'Faskes_Lain',
  DASH: 'DASH'
};

export type AlasanKedatangan = (typeof AlasanKedatangan)[keyof typeof AlasanKedatangan]


export const JenisKelamin: {
  L: 'L',
  P: 'P'
};

export type JenisKelamin = (typeof JenisKelamin)[keyof typeof JenisKelamin]


export const GolonganDarah: {
  A: 'A',
  B: 'B',
  O: 'O',
  AB: 'AB',
  MINUS: 'MINUS'
};

export type GolonganDarah = (typeof GolonganDarah)[keyof typeof GolonganDarah]


export const StatusNikah: {
  BELUM_MENIKAH: 'BELUM_MENIKAH',
  MENIKAH: 'MENIKAH',
  JANDA: 'JANDA',
  DUDHA: 'DUDHA',
  JOMBLO: 'JOMBLO'
};

export type StatusNikah = (typeof StatusNikah)[keyof typeof StatusNikah]


export const StatusDokter: {
  AKTIF: 'AKTIF',
  NONAKTIF: 'NONAKTIF'
};

export type StatusDokter = (typeof StatusDokter)[keyof typeof StatusDokter]


export const StatusKamar: {
  ISI: 'ISI',
  KOSONG: 'KOSONG',
  DIBERSIHKAN: 'DIBERSIHKAN',
  DIBOOKING: 'DIBOOKING',
  PERBAIKAN: 'PERBAIKAN'
};

export type StatusKamar = (typeof StatusKamar)[keyof typeof StatusKamar]


export const KelasKamar: {
  KELAS_1: 'KELAS_1',
  KELAS_2: 'KELAS_2',
  KELAS_3: 'KELAS_3',
  KELAS_UTAMA: 'KELAS_UTAMA',
  KELAS_VIP: 'KELAS_VIP',
  KELAS_VVIP: 'KELAS_VVIP'
};

export type KelasKamar = (typeof KelasKamar)[keyof typeof KelasKamar]


export const StatusData: {
  NON_AKTIF: 'NON_AKTIF',
  AKTIF: 'AKTIF'
};

export type StatusData = (typeof StatusData)[keyof typeof StatusData]


export const KategoriOperasi: {
  MINUS: 'MINUS',
  KHUSUS: 'KHUSUS',
  BESAR: 'BESAR',
  SEDANG: 'SEDANG',
  KECIL: 'KECIL',
  ELEKTIVE: 'ELEKTIVE',
  EMERGENCY: 'EMERGENCY'
};

export type KategoriOperasi = (typeof KategoriOperasi)[keyof typeof KategoriOperasi]


export const StatusOperasi: {
  RANAP: 'RANAP',
  RALAN: 'RALAN'
};

export type StatusOperasi = (typeof StatusOperasi)[keyof typeof StatusOperasi]


export const StatusPeriksaLab: {
  Ralan: 'Ralan',
  Ranap: 'Ranap'
};

export type StatusPeriksaLab = (typeof StatusPeriksaLab)[keyof typeof StatusPeriksaLab]


export const KategoriPeriksaLab: {
  PA: 'PA',
  PK: 'PK',
  MB: 'MB'
};

export type KategoriPeriksaLab = (typeof KategoriPeriksaLab)[keyof typeof KategoriPeriksaLab]


export const GolDarah: {
  A: 'A',
  B: 'B',
  O: 'O',
  AB: 'AB',
  MINUS: 'MINUS'
};

export type GolDarah = (typeof GolDarah)[keyof typeof GolDarah]


export const StatusPetugas: {
  AKTIF: 'AKTIF',
  NONAKTIF: 'NONAKTIF'
};

export type StatusPetugas = (typeof StatusPetugas)[keyof typeof StatusPetugas]


export const PoliklinikStatus: {
  NONAKTIF: 'NONAKTIF',
  AKTIF: 'AKTIF'
};

export type PoliklinikStatus = (typeof PoliklinikStatus)[keyof typeof PoliklinikStatus]


export const StatusRegPeriksa: {
  Belum: 'Belum',
  Sudah: 'Sudah',
  Batal: 'Batal',
  Berkas_Diterima: 'Berkas_Diterima',
  Dirujuk: 'Dirujuk',
  Meninggal: 'Meninggal',
  Dirawat: 'Dirawat',
  Pulang_Paksa: 'Pulang_Paksa'
};

export type StatusRegPeriksa = (typeof StatusRegPeriksa)[keyof typeof StatusRegPeriksa]


export const StatusDaftar: {
  DASH: 'DASH',
  Lama: 'Lama',
  Baru: 'Baru'
};

export type StatusDaftar = (typeof StatusDaftar)[keyof typeof StatusDaftar]


export const StatusLanjut: {
  Ralan: 'Ralan',
  Ranap: 'Ranap'
};

export type StatusLanjut = (typeof StatusLanjut)[keyof typeof StatusLanjut]


export const StatusUmur: {
  Th: 'Th',
  Bl: 'Bl',
  Hr: 'Hr'
};

export type StatusUmur = (typeof StatusUmur)[keyof typeof StatusUmur]


export const StatusBayar: {
  Sudah_Bayar: 'Sudah_Bayar',
  Belum_Bayar: 'Belum_Bayar'
};

export type StatusBayar = (typeof StatusBayar)[keyof typeof StatusBayar]


export const StatusPoli: {
  Lama: 'Lama',
  Baru: 'Baru'
};

export type StatusPoli = (typeof StatusPoli)[keyof typeof StatusPoli]


export const StatusResepObat: {
  ralan: 'ralan',
  ranap: 'ranap'
};

export type StatusResepObat = (typeof StatusResepObat)[keyof typeof StatusResepObat]


export const TelaahStatus: {
  Ya: 'Ya',
  Tidak: 'Tidak'
};

export type TelaahStatus = (typeof TelaahStatus)[keyof typeof TelaahStatus]

}

export type StatusBookingOperasi = $Enums.StatusBookingOperasi

export const StatusBookingOperasi: typeof $Enums.StatusBookingOperasi

export type StatusBarang = $Enums.StatusBarang

export const StatusBarang: typeof $Enums.StatusBarang

export type CaraMasuk = $Enums.CaraMasuk

export const CaraMasuk: typeof $Enums.CaraMasuk

export type AlatTransportasi = $Enums.AlatTransportasi

export const AlatTransportasi: typeof $Enums.AlatTransportasi

export type AlasanKedatangan = $Enums.AlasanKedatangan

export const AlasanKedatangan: typeof $Enums.AlasanKedatangan

export type JenisKelamin = $Enums.JenisKelamin

export const JenisKelamin: typeof $Enums.JenisKelamin

export type GolonganDarah = $Enums.GolonganDarah

export const GolonganDarah: typeof $Enums.GolonganDarah

export type StatusNikah = $Enums.StatusNikah

export const StatusNikah: typeof $Enums.StatusNikah

export type StatusDokter = $Enums.StatusDokter

export const StatusDokter: typeof $Enums.StatusDokter

export type StatusKamar = $Enums.StatusKamar

export const StatusKamar: typeof $Enums.StatusKamar

export type KelasKamar = $Enums.KelasKamar

export const KelasKamar: typeof $Enums.KelasKamar

export type StatusData = $Enums.StatusData

export const StatusData: typeof $Enums.StatusData

export type KategoriOperasi = $Enums.KategoriOperasi

export const KategoriOperasi: typeof $Enums.KategoriOperasi

export type StatusOperasi = $Enums.StatusOperasi

export const StatusOperasi: typeof $Enums.StatusOperasi

export type StatusPeriksaLab = $Enums.StatusPeriksaLab

export const StatusPeriksaLab: typeof $Enums.StatusPeriksaLab

export type KategoriPeriksaLab = $Enums.KategoriPeriksaLab

export const KategoriPeriksaLab: typeof $Enums.KategoriPeriksaLab

export type GolDarah = $Enums.GolDarah

export const GolDarah: typeof $Enums.GolDarah

export type StatusPetugas = $Enums.StatusPetugas

export const StatusPetugas: typeof $Enums.StatusPetugas

export type PoliklinikStatus = $Enums.PoliklinikStatus

export const PoliklinikStatus: typeof $Enums.PoliklinikStatus

export type StatusRegPeriksa = $Enums.StatusRegPeriksa

export const StatusRegPeriksa: typeof $Enums.StatusRegPeriksa

export type StatusDaftar = $Enums.StatusDaftar

export const StatusDaftar: typeof $Enums.StatusDaftar

export type StatusLanjut = $Enums.StatusLanjut

export const StatusLanjut: typeof $Enums.StatusLanjut

export type StatusUmur = $Enums.StatusUmur

export const StatusUmur: typeof $Enums.StatusUmur

export type StatusBayar = $Enums.StatusBayar

export const StatusBayar: typeof $Enums.StatusBayar

export type StatusPoli = $Enums.StatusPoli

export const StatusPoli: typeof $Enums.StatusPoli

export type StatusResepObat = $Enums.StatusResepObat

export const StatusResepObat: typeof $Enums.StatusResepObat

export type TelaahStatus = $Enums.TelaahStatus

export const TelaahStatus: typeof $Enums.TelaahStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Booking_operasis
 * const booking_operasis = await prisma.booking_operasi.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Booking_operasis
   * const booking_operasis = await prisma.booking_operasi.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.booking_operasi`: Exposes CRUD operations for the **booking_operasi** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Booking_operasis
    * const booking_operasis = await prisma.booking_operasi.findMany()
    * ```
    */
  get booking_operasi(): Prisma.booking_operasiDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.databarang`: Exposes CRUD operations for the **databarang** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Databarangs
    * const databarangs = await prisma.databarang.findMany()
    * ```
    */
  get databarang(): Prisma.databarangDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.dataTriaseIgd`: Exposes CRUD operations for the **DataTriaseIgd** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DataTriaseIgds
    * const dataTriaseIgds = await prisma.dataTriaseIgd.findMany()
    * ```
    */
  get dataTriaseIgd(): Prisma.DataTriaseIgdDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.detailNotaInap`: Exposes CRUD operations for the **DetailNotaInap** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DetailNotaInaps
    * const detailNotaInaps = await prisma.detailNotaInap.findMany()
    * ```
    */
  get detailNotaInap(): Prisma.DetailNotaInapDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.detailNotaJalan`: Exposes CRUD operations for the **DetailNotaJalan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DetailNotaJalans
    * const detailNotaJalans = await prisma.detailNotaJalan.findMany()
    * ```
    */
  get detailNotaJalan(): Prisma.DetailNotaJalanDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.dokter`: Exposes CRUD operations for the **dokter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Dokters
    * const dokters = await prisma.dokter.findMany()
    * ```
    */
  get dokter(): Prisma.dokterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kamar`: Exposes CRUD operations for the **Kamar** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Kamars
    * const kamars = await prisma.kamar.findMany()
    * ```
    */
  get kamar(): Prisma.KamarDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.operasi`: Exposes CRUD operations for the **Operasi** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Operasis
    * const operasis = await prisma.operasi.findMany()
    * ```
    */
  get operasi(): Prisma.OperasiDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.opname`: Exposes CRUD operations for the **Opname** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Opnames
    * const opnames = await prisma.opname.findMany()
    * ```
    */
  get opname(): Prisma.OpnameDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.periksaLab`: Exposes CRUD operations for the **PeriksaLab** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PeriksaLabs
    * const periksaLabs = await prisma.periksaLab.findMany()
    * ```
    */
  get periksaLab(): Prisma.PeriksaLabDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.petugas`: Exposes CRUD operations for the **Petugas** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Petugases
    * const petugases = await prisma.petugas.findMany()
    * ```
    */
  get petugas(): Prisma.PetugasDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.poliklinik`: Exposes CRUD operations for the **Poliklinik** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Polikliniks
    * const polikliniks = await prisma.poliklinik.findMany()
    * ```
    */
  get poliklinik(): Prisma.PoliklinikDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.regPeriksa`: Exposes CRUD operations for the **RegPeriksa** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RegPeriksas
    * const regPeriksas = await prisma.regPeriksa.findMany()
    * ```
    */
  get regPeriksa(): Prisma.RegPeriksaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.resepObat`: Exposes CRUD operations for the **ResepObat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ResepObats
    * const resepObats = await prisma.resepObat.findMany()
    * ```
    */
  get resepObat(): Prisma.ResepObatDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ruangOk`: Exposes CRUD operations for the **RuangOk** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RuangOks
    * const ruangOks = await prisma.ruangOk.findMany()
    * ```
    */
  get ruangOk(): Prisma.RuangOkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.telaahFarmasi`: Exposes CRUD operations for the **TelaahFarmasi** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TelaahFarmasis
    * const telaahFarmasis = await prisma.telaahFarmasi.findMany()
    * ```
    */
  get telaahFarmasi(): Prisma.TelaahFarmasiDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    booking_operasi: 'booking_operasi',
    databarang: 'databarang',
    DataTriaseIgd: 'DataTriaseIgd',
    DetailNotaInap: 'DetailNotaInap',
    DetailNotaJalan: 'DetailNotaJalan',
    dokter: 'dokter',
    Kamar: 'Kamar',
    Operasi: 'Operasi',
    Opname: 'Opname',
    PeriksaLab: 'PeriksaLab',
    Petugas: 'Petugas',
    Poliklinik: 'Poliklinik',
    RegPeriksa: 'RegPeriksa',
    ResepObat: 'ResepObat',
    RuangOk: 'RuangOk',
    TelaahFarmasi: 'TelaahFarmasi'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "booking_operasi" | "databarang" | "dataTriaseIgd" | "detailNotaInap" | "detailNotaJalan" | "dokter" | "kamar" | "operasi" | "opname" | "periksaLab" | "petugas" | "poliklinik" | "regPeriksa" | "resepObat" | "ruangOk" | "telaahFarmasi"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      booking_operasi: {
        payload: Prisma.$booking_operasiPayload<ExtArgs>
        fields: Prisma.booking_operasiFieldRefs
        operations: {
          findUnique: {
            args: Prisma.booking_operasiFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.booking_operasiFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload>
          }
          findFirst: {
            args: Prisma.booking_operasiFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.booking_operasiFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload>
          }
          findMany: {
            args: Prisma.booking_operasiFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload>[]
          }
          create: {
            args: Prisma.booking_operasiCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload>
          }
          createMany: {
            args: Prisma.booking_operasiCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.booking_operasiDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload>
          }
          update: {
            args: Prisma.booking_operasiUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload>
          }
          deleteMany: {
            args: Prisma.booking_operasiDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.booking_operasiUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.booking_operasiUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$booking_operasiPayload>
          }
          aggregate: {
            args: Prisma.Booking_operasiAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBooking_operasi>
          }
          groupBy: {
            args: Prisma.booking_operasiGroupByArgs<ExtArgs>
            result: $Utils.Optional<Booking_operasiGroupByOutputType>[]
          }
          count: {
            args: Prisma.booking_operasiCountArgs<ExtArgs>
            result: $Utils.Optional<Booking_operasiCountAggregateOutputType> | number
          }
        }
      }
      databarang: {
        payload: Prisma.$databarangPayload<ExtArgs>
        fields: Prisma.databarangFieldRefs
        operations: {
          findUnique: {
            args: Prisma.databarangFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.databarangFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload>
          }
          findFirst: {
            args: Prisma.databarangFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.databarangFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload>
          }
          findMany: {
            args: Prisma.databarangFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload>[]
          }
          create: {
            args: Prisma.databarangCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload>
          }
          createMany: {
            args: Prisma.databarangCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.databarangDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload>
          }
          update: {
            args: Prisma.databarangUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload>
          }
          deleteMany: {
            args: Prisma.databarangDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.databarangUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.databarangUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$databarangPayload>
          }
          aggregate: {
            args: Prisma.DatabarangAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDatabarang>
          }
          groupBy: {
            args: Prisma.databarangGroupByArgs<ExtArgs>
            result: $Utils.Optional<DatabarangGroupByOutputType>[]
          }
          count: {
            args: Prisma.databarangCountArgs<ExtArgs>
            result: $Utils.Optional<DatabarangCountAggregateOutputType> | number
          }
        }
      }
      DataTriaseIgd: {
        payload: Prisma.$DataTriaseIgdPayload<ExtArgs>
        fields: Prisma.DataTriaseIgdFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DataTriaseIgdFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DataTriaseIgdFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload>
          }
          findFirst: {
            args: Prisma.DataTriaseIgdFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DataTriaseIgdFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload>
          }
          findMany: {
            args: Prisma.DataTriaseIgdFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload>[]
          }
          create: {
            args: Prisma.DataTriaseIgdCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload>
          }
          createMany: {
            args: Prisma.DataTriaseIgdCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.DataTriaseIgdDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload>
          }
          update: {
            args: Prisma.DataTriaseIgdUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload>
          }
          deleteMany: {
            args: Prisma.DataTriaseIgdDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DataTriaseIgdUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DataTriaseIgdUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DataTriaseIgdPayload>
          }
          aggregate: {
            args: Prisma.DataTriaseIgdAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDataTriaseIgd>
          }
          groupBy: {
            args: Prisma.DataTriaseIgdGroupByArgs<ExtArgs>
            result: $Utils.Optional<DataTriaseIgdGroupByOutputType>[]
          }
          count: {
            args: Prisma.DataTriaseIgdCountArgs<ExtArgs>
            result: $Utils.Optional<DataTriaseIgdCountAggregateOutputType> | number
          }
        }
      }
      DetailNotaInap: {
        payload: Prisma.$DetailNotaInapPayload<ExtArgs>
        fields: Prisma.DetailNotaInapFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DetailNotaInapFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DetailNotaInapFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload>
          }
          findFirst: {
            args: Prisma.DetailNotaInapFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DetailNotaInapFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload>
          }
          findMany: {
            args: Prisma.DetailNotaInapFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload>[]
          }
          create: {
            args: Prisma.DetailNotaInapCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload>
          }
          createMany: {
            args: Prisma.DetailNotaInapCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.DetailNotaInapDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload>
          }
          update: {
            args: Prisma.DetailNotaInapUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload>
          }
          deleteMany: {
            args: Prisma.DetailNotaInapDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DetailNotaInapUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DetailNotaInapUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaInapPayload>
          }
          aggregate: {
            args: Prisma.DetailNotaInapAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDetailNotaInap>
          }
          groupBy: {
            args: Prisma.DetailNotaInapGroupByArgs<ExtArgs>
            result: $Utils.Optional<DetailNotaInapGroupByOutputType>[]
          }
          count: {
            args: Prisma.DetailNotaInapCountArgs<ExtArgs>
            result: $Utils.Optional<DetailNotaInapCountAggregateOutputType> | number
          }
        }
      }
      DetailNotaJalan: {
        payload: Prisma.$DetailNotaJalanPayload<ExtArgs>
        fields: Prisma.DetailNotaJalanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DetailNotaJalanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DetailNotaJalanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload>
          }
          findFirst: {
            args: Prisma.DetailNotaJalanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DetailNotaJalanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload>
          }
          findMany: {
            args: Prisma.DetailNotaJalanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload>[]
          }
          create: {
            args: Prisma.DetailNotaJalanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload>
          }
          createMany: {
            args: Prisma.DetailNotaJalanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.DetailNotaJalanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload>
          }
          update: {
            args: Prisma.DetailNotaJalanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload>
          }
          deleteMany: {
            args: Prisma.DetailNotaJalanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DetailNotaJalanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DetailNotaJalanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DetailNotaJalanPayload>
          }
          aggregate: {
            args: Prisma.DetailNotaJalanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDetailNotaJalan>
          }
          groupBy: {
            args: Prisma.DetailNotaJalanGroupByArgs<ExtArgs>
            result: $Utils.Optional<DetailNotaJalanGroupByOutputType>[]
          }
          count: {
            args: Prisma.DetailNotaJalanCountArgs<ExtArgs>
            result: $Utils.Optional<DetailNotaJalanCountAggregateOutputType> | number
          }
        }
      }
      dokter: {
        payload: Prisma.$dokterPayload<ExtArgs>
        fields: Prisma.dokterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.dokterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.dokterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload>
          }
          findFirst: {
            args: Prisma.dokterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.dokterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload>
          }
          findMany: {
            args: Prisma.dokterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload>[]
          }
          create: {
            args: Prisma.dokterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload>
          }
          createMany: {
            args: Prisma.dokterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.dokterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload>
          }
          update: {
            args: Prisma.dokterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload>
          }
          deleteMany: {
            args: Prisma.dokterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.dokterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.dokterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$dokterPayload>
          }
          aggregate: {
            args: Prisma.DokterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDokter>
          }
          groupBy: {
            args: Prisma.dokterGroupByArgs<ExtArgs>
            result: $Utils.Optional<DokterGroupByOutputType>[]
          }
          count: {
            args: Prisma.dokterCountArgs<ExtArgs>
            result: $Utils.Optional<DokterCountAggregateOutputType> | number
          }
        }
      }
      Kamar: {
        payload: Prisma.$KamarPayload<ExtArgs>
        fields: Prisma.KamarFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KamarFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KamarFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload>
          }
          findFirst: {
            args: Prisma.KamarFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KamarFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload>
          }
          findMany: {
            args: Prisma.KamarFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload>[]
          }
          create: {
            args: Prisma.KamarCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload>
          }
          createMany: {
            args: Prisma.KamarCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.KamarDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload>
          }
          update: {
            args: Prisma.KamarUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload>
          }
          deleteMany: {
            args: Prisma.KamarDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KamarUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.KamarUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KamarPayload>
          }
          aggregate: {
            args: Prisma.KamarAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKamar>
          }
          groupBy: {
            args: Prisma.KamarGroupByArgs<ExtArgs>
            result: $Utils.Optional<KamarGroupByOutputType>[]
          }
          count: {
            args: Prisma.KamarCountArgs<ExtArgs>
            result: $Utils.Optional<KamarCountAggregateOutputType> | number
          }
        }
      }
      Operasi: {
        payload: Prisma.$OperasiPayload<ExtArgs>
        fields: Prisma.OperasiFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OperasiFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OperasiFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload>
          }
          findFirst: {
            args: Prisma.OperasiFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OperasiFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload>
          }
          findMany: {
            args: Prisma.OperasiFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload>[]
          }
          create: {
            args: Prisma.OperasiCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload>
          }
          createMany: {
            args: Prisma.OperasiCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.OperasiDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload>
          }
          update: {
            args: Prisma.OperasiUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload>
          }
          deleteMany: {
            args: Prisma.OperasiDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OperasiUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OperasiUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperasiPayload>
          }
          aggregate: {
            args: Prisma.OperasiAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOperasi>
          }
          groupBy: {
            args: Prisma.OperasiGroupByArgs<ExtArgs>
            result: $Utils.Optional<OperasiGroupByOutputType>[]
          }
          count: {
            args: Prisma.OperasiCountArgs<ExtArgs>
            result: $Utils.Optional<OperasiCountAggregateOutputType> | number
          }
        }
      }
      Opname: {
        payload: Prisma.$OpnamePayload<ExtArgs>
        fields: Prisma.OpnameFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OpnameFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OpnameFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload>
          }
          findFirst: {
            args: Prisma.OpnameFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OpnameFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload>
          }
          findMany: {
            args: Prisma.OpnameFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload>[]
          }
          create: {
            args: Prisma.OpnameCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload>
          }
          createMany: {
            args: Prisma.OpnameCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.OpnameDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload>
          }
          update: {
            args: Prisma.OpnameUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload>
          }
          deleteMany: {
            args: Prisma.OpnameDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OpnameUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OpnameUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OpnamePayload>
          }
          aggregate: {
            args: Prisma.OpnameAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOpname>
          }
          groupBy: {
            args: Prisma.OpnameGroupByArgs<ExtArgs>
            result: $Utils.Optional<OpnameGroupByOutputType>[]
          }
          count: {
            args: Prisma.OpnameCountArgs<ExtArgs>
            result: $Utils.Optional<OpnameCountAggregateOutputType> | number
          }
        }
      }
      PeriksaLab: {
        payload: Prisma.$PeriksaLabPayload<ExtArgs>
        fields: Prisma.PeriksaLabFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PeriksaLabFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PeriksaLabFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload>
          }
          findFirst: {
            args: Prisma.PeriksaLabFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PeriksaLabFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload>
          }
          findMany: {
            args: Prisma.PeriksaLabFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload>[]
          }
          create: {
            args: Prisma.PeriksaLabCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload>
          }
          createMany: {
            args: Prisma.PeriksaLabCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PeriksaLabDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload>
          }
          update: {
            args: Prisma.PeriksaLabUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload>
          }
          deleteMany: {
            args: Prisma.PeriksaLabDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PeriksaLabUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PeriksaLabUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PeriksaLabPayload>
          }
          aggregate: {
            args: Prisma.PeriksaLabAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePeriksaLab>
          }
          groupBy: {
            args: Prisma.PeriksaLabGroupByArgs<ExtArgs>
            result: $Utils.Optional<PeriksaLabGroupByOutputType>[]
          }
          count: {
            args: Prisma.PeriksaLabCountArgs<ExtArgs>
            result: $Utils.Optional<PeriksaLabCountAggregateOutputType> | number
          }
        }
      }
      Petugas: {
        payload: Prisma.$PetugasPayload<ExtArgs>
        fields: Prisma.PetugasFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PetugasFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PetugasFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload>
          }
          findFirst: {
            args: Prisma.PetugasFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PetugasFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload>
          }
          findMany: {
            args: Prisma.PetugasFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload>[]
          }
          create: {
            args: Prisma.PetugasCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload>
          }
          createMany: {
            args: Prisma.PetugasCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PetugasDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload>
          }
          update: {
            args: Prisma.PetugasUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload>
          }
          deleteMany: {
            args: Prisma.PetugasDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PetugasUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PetugasUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PetugasPayload>
          }
          aggregate: {
            args: Prisma.PetugasAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePetugas>
          }
          groupBy: {
            args: Prisma.PetugasGroupByArgs<ExtArgs>
            result: $Utils.Optional<PetugasGroupByOutputType>[]
          }
          count: {
            args: Prisma.PetugasCountArgs<ExtArgs>
            result: $Utils.Optional<PetugasCountAggregateOutputType> | number
          }
        }
      }
      Poliklinik: {
        payload: Prisma.$PoliklinikPayload<ExtArgs>
        fields: Prisma.PoliklinikFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PoliklinikFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PoliklinikFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload>
          }
          findFirst: {
            args: Prisma.PoliklinikFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PoliklinikFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload>
          }
          findMany: {
            args: Prisma.PoliklinikFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload>[]
          }
          create: {
            args: Prisma.PoliklinikCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload>
          }
          createMany: {
            args: Prisma.PoliklinikCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PoliklinikDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload>
          }
          update: {
            args: Prisma.PoliklinikUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload>
          }
          deleteMany: {
            args: Prisma.PoliklinikDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PoliklinikUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PoliklinikUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PoliklinikPayload>
          }
          aggregate: {
            args: Prisma.PoliklinikAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePoliklinik>
          }
          groupBy: {
            args: Prisma.PoliklinikGroupByArgs<ExtArgs>
            result: $Utils.Optional<PoliklinikGroupByOutputType>[]
          }
          count: {
            args: Prisma.PoliklinikCountArgs<ExtArgs>
            result: $Utils.Optional<PoliklinikCountAggregateOutputType> | number
          }
        }
      }
      RegPeriksa: {
        payload: Prisma.$RegPeriksaPayload<ExtArgs>
        fields: Prisma.RegPeriksaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RegPeriksaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RegPeriksaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload>
          }
          findFirst: {
            args: Prisma.RegPeriksaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RegPeriksaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload>
          }
          findMany: {
            args: Prisma.RegPeriksaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload>[]
          }
          create: {
            args: Prisma.RegPeriksaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload>
          }
          createMany: {
            args: Prisma.RegPeriksaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.RegPeriksaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload>
          }
          update: {
            args: Prisma.RegPeriksaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload>
          }
          deleteMany: {
            args: Prisma.RegPeriksaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RegPeriksaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RegPeriksaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RegPeriksaPayload>
          }
          aggregate: {
            args: Prisma.RegPeriksaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRegPeriksa>
          }
          groupBy: {
            args: Prisma.RegPeriksaGroupByArgs<ExtArgs>
            result: $Utils.Optional<RegPeriksaGroupByOutputType>[]
          }
          count: {
            args: Prisma.RegPeriksaCountArgs<ExtArgs>
            result: $Utils.Optional<RegPeriksaCountAggregateOutputType> | number
          }
        }
      }
      ResepObat: {
        payload: Prisma.$ResepObatPayload<ExtArgs>
        fields: Prisma.ResepObatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResepObatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResepObatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload>
          }
          findFirst: {
            args: Prisma.ResepObatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResepObatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload>
          }
          findMany: {
            args: Prisma.ResepObatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload>[]
          }
          create: {
            args: Prisma.ResepObatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload>
          }
          createMany: {
            args: Prisma.ResepObatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ResepObatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload>
          }
          update: {
            args: Prisma.ResepObatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload>
          }
          deleteMany: {
            args: Prisma.ResepObatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResepObatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ResepObatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResepObatPayload>
          }
          aggregate: {
            args: Prisma.ResepObatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResepObat>
          }
          groupBy: {
            args: Prisma.ResepObatGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResepObatGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResepObatCountArgs<ExtArgs>
            result: $Utils.Optional<ResepObatCountAggregateOutputType> | number
          }
        }
      }
      RuangOk: {
        payload: Prisma.$RuangOkPayload<ExtArgs>
        fields: Prisma.RuangOkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RuangOkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RuangOkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload>
          }
          findFirst: {
            args: Prisma.RuangOkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RuangOkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload>
          }
          findMany: {
            args: Prisma.RuangOkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload>[]
          }
          create: {
            args: Prisma.RuangOkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload>
          }
          createMany: {
            args: Prisma.RuangOkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.RuangOkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload>
          }
          update: {
            args: Prisma.RuangOkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload>
          }
          deleteMany: {
            args: Prisma.RuangOkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RuangOkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RuangOkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuangOkPayload>
          }
          aggregate: {
            args: Prisma.RuangOkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRuangOk>
          }
          groupBy: {
            args: Prisma.RuangOkGroupByArgs<ExtArgs>
            result: $Utils.Optional<RuangOkGroupByOutputType>[]
          }
          count: {
            args: Prisma.RuangOkCountArgs<ExtArgs>
            result: $Utils.Optional<RuangOkCountAggregateOutputType> | number
          }
        }
      }
      TelaahFarmasi: {
        payload: Prisma.$TelaahFarmasiPayload<ExtArgs>
        fields: Prisma.TelaahFarmasiFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TelaahFarmasiFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TelaahFarmasiFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload>
          }
          findFirst: {
            args: Prisma.TelaahFarmasiFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TelaahFarmasiFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload>
          }
          findMany: {
            args: Prisma.TelaahFarmasiFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload>[]
          }
          create: {
            args: Prisma.TelaahFarmasiCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload>
          }
          createMany: {
            args: Prisma.TelaahFarmasiCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.TelaahFarmasiDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload>
          }
          update: {
            args: Prisma.TelaahFarmasiUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload>
          }
          deleteMany: {
            args: Prisma.TelaahFarmasiDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TelaahFarmasiUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TelaahFarmasiUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TelaahFarmasiPayload>
          }
          aggregate: {
            args: Prisma.TelaahFarmasiAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTelaahFarmasi>
          }
          groupBy: {
            args: Prisma.TelaahFarmasiGroupByArgs<ExtArgs>
            result: $Utils.Optional<TelaahFarmasiGroupByOutputType>[]
          }
          count: {
            args: Prisma.TelaahFarmasiCountArgs<ExtArgs>
            result: $Utils.Optional<TelaahFarmasiCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    booking_operasi?: booking_operasiOmit
    databarang?: databarangOmit
    dataTriaseIgd?: DataTriaseIgdOmit
    detailNotaInap?: DetailNotaInapOmit
    detailNotaJalan?: DetailNotaJalanOmit
    dokter?: dokterOmit
    kamar?: KamarOmit
    operasi?: OperasiOmit
    opname?: OpnameOmit
    periksaLab?: PeriksaLabOmit
    petugas?: PetugasOmit
    poliklinik?: PoliklinikOmit
    regPeriksa?: RegPeriksaOmit
    resepObat?: ResepObatOmit
    ruangOk?: RuangOkOmit
    telaahFarmasi?: TelaahFarmasiOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type RegPeriksaCountOutputType
   */

  export type RegPeriksaCountOutputType = {
    detailNotaJalan: number
    detailNotaInap: number
  }

  export type RegPeriksaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    detailNotaJalan?: boolean | RegPeriksaCountOutputTypeCountDetailNotaJalanArgs
    detailNotaInap?: boolean | RegPeriksaCountOutputTypeCountDetailNotaInapArgs
  }

  // Custom InputTypes
  /**
   * RegPeriksaCountOutputType without action
   */
  export type RegPeriksaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksaCountOutputType
     */
    select?: RegPeriksaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RegPeriksaCountOutputType without action
   */
  export type RegPeriksaCountOutputTypeCountDetailNotaJalanArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DetailNotaJalanWhereInput
  }

  /**
   * RegPeriksaCountOutputType without action
   */
  export type RegPeriksaCountOutputTypeCountDetailNotaInapArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DetailNotaInapWhereInput
  }


  /**
   * Models
   */

  /**
   * Model booking_operasi
   */

  export type AggregateBooking_operasi = {
    _count: Booking_operasiCountAggregateOutputType | null
    _min: Booking_operasiMinAggregateOutputType | null
    _max: Booking_operasiMaxAggregateOutputType | null
  }

  export type Booking_operasiMinAggregateOutputType = {
    no_rawat: string | null
    kode_paket: string | null
    tanggal: Date | null
    jam_mulai: Date | null
    jam_selesai: Date | null
    status: $Enums.StatusBookingOperasi | null
    kd_dokter: string | null
    kd_ruang_ok: string | null
  }

  export type Booking_operasiMaxAggregateOutputType = {
    no_rawat: string | null
    kode_paket: string | null
    tanggal: Date | null
    jam_mulai: Date | null
    jam_selesai: Date | null
    status: $Enums.StatusBookingOperasi | null
    kd_dokter: string | null
    kd_ruang_ok: string | null
  }

  export type Booking_operasiCountAggregateOutputType = {
    no_rawat: number
    kode_paket: number
    tanggal: number
    jam_mulai: number
    jam_selesai: number
    status: number
    kd_dokter: number
    kd_ruang_ok: number
    _all: number
  }


  export type Booking_operasiMinAggregateInputType = {
    no_rawat?: true
    kode_paket?: true
    tanggal?: true
    jam_mulai?: true
    jam_selesai?: true
    status?: true
    kd_dokter?: true
    kd_ruang_ok?: true
  }

  export type Booking_operasiMaxAggregateInputType = {
    no_rawat?: true
    kode_paket?: true
    tanggal?: true
    jam_mulai?: true
    jam_selesai?: true
    status?: true
    kd_dokter?: true
    kd_ruang_ok?: true
  }

  export type Booking_operasiCountAggregateInputType = {
    no_rawat?: true
    kode_paket?: true
    tanggal?: true
    jam_mulai?: true
    jam_selesai?: true
    status?: true
    kd_dokter?: true
    kd_ruang_ok?: true
    _all?: true
  }

  export type Booking_operasiAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which booking_operasi to aggregate.
     */
    where?: booking_operasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of booking_operasis to fetch.
     */
    orderBy?: booking_operasiOrderByWithRelationInput | booking_operasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: booking_operasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` booking_operasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` booking_operasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned booking_operasis
    **/
    _count?: true | Booking_operasiCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Booking_operasiMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Booking_operasiMaxAggregateInputType
  }

  export type GetBooking_operasiAggregateType<T extends Booking_operasiAggregateArgs> = {
        [P in keyof T & keyof AggregateBooking_operasi]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBooking_operasi[P]>
      : GetScalarType<T[P], AggregateBooking_operasi[P]>
  }




  export type booking_operasiGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: booking_operasiWhereInput
    orderBy?: booking_operasiOrderByWithAggregationInput | booking_operasiOrderByWithAggregationInput[]
    by: Booking_operasiScalarFieldEnum[] | Booking_operasiScalarFieldEnum
    having?: booking_operasiScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Booking_operasiCountAggregateInputType | true
    _min?: Booking_operasiMinAggregateInputType
    _max?: Booking_operasiMaxAggregateInputType
  }

  export type Booking_operasiGroupByOutputType = {
    no_rawat: string
    kode_paket: string
    tanggal: Date
    jam_mulai: Date
    jam_selesai: Date
    status: $Enums.StatusBookingOperasi
    kd_dokter: string
    kd_ruang_ok: string
    _count: Booking_operasiCountAggregateOutputType | null
    _min: Booking_operasiMinAggregateOutputType | null
    _max: Booking_operasiMaxAggregateOutputType | null
  }

  type GetBooking_operasiGroupByPayload<T extends booking_operasiGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Booking_operasiGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Booking_operasiGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Booking_operasiGroupByOutputType[P]>
            : GetScalarType<T[P], Booking_operasiGroupByOutputType[P]>
        }
      >
    >


  export type booking_operasiSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    no_rawat?: boolean
    kode_paket?: boolean
    tanggal?: boolean
    jam_mulai?: boolean
    jam_selesai?: boolean
    status?: boolean
    kd_dokter?: boolean
    kd_ruang_ok?: boolean
  }, ExtArgs["result"]["booking_operasi"]>



  export type booking_operasiSelectScalar = {
    no_rawat?: boolean
    kode_paket?: boolean
    tanggal?: boolean
    jam_mulai?: boolean
    jam_selesai?: boolean
    status?: boolean
    kd_dokter?: boolean
    kd_ruang_ok?: boolean
  }

  export type booking_operasiOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"no_rawat" | "kode_paket" | "tanggal" | "jam_mulai" | "jam_selesai" | "status" | "kd_dokter" | "kd_ruang_ok", ExtArgs["result"]["booking_operasi"]>

  export type $booking_operasiPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "booking_operasi"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      no_rawat: string
      kode_paket: string
      tanggal: Date
      jam_mulai: Date
      jam_selesai: Date
      status: $Enums.StatusBookingOperasi
      kd_dokter: string
      kd_ruang_ok: string
    }, ExtArgs["result"]["booking_operasi"]>
    composites: {}
  }

  type booking_operasiGetPayload<S extends boolean | null | undefined | booking_operasiDefaultArgs> = $Result.GetResult<Prisma.$booking_operasiPayload, S>

  type booking_operasiCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<booking_operasiFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Booking_operasiCountAggregateInputType | true
    }

  export interface booking_operasiDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['booking_operasi'], meta: { name: 'booking_operasi' } }
    /**
     * Find zero or one Booking_operasi that matches the filter.
     * @param {booking_operasiFindUniqueArgs} args - Arguments to find a Booking_operasi
     * @example
     * // Get one Booking_operasi
     * const booking_operasi = await prisma.booking_operasi.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends booking_operasiFindUniqueArgs>(args: SelectSubset<T, booking_operasiFindUniqueArgs<ExtArgs>>): Prisma__booking_operasiClient<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Booking_operasi that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {booking_operasiFindUniqueOrThrowArgs} args - Arguments to find a Booking_operasi
     * @example
     * // Get one Booking_operasi
     * const booking_operasi = await prisma.booking_operasi.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends booking_operasiFindUniqueOrThrowArgs>(args: SelectSubset<T, booking_operasiFindUniqueOrThrowArgs<ExtArgs>>): Prisma__booking_operasiClient<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Booking_operasi that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {booking_operasiFindFirstArgs} args - Arguments to find a Booking_operasi
     * @example
     * // Get one Booking_operasi
     * const booking_operasi = await prisma.booking_operasi.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends booking_operasiFindFirstArgs>(args?: SelectSubset<T, booking_operasiFindFirstArgs<ExtArgs>>): Prisma__booking_operasiClient<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Booking_operasi that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {booking_operasiFindFirstOrThrowArgs} args - Arguments to find a Booking_operasi
     * @example
     * // Get one Booking_operasi
     * const booking_operasi = await prisma.booking_operasi.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends booking_operasiFindFirstOrThrowArgs>(args?: SelectSubset<T, booking_operasiFindFirstOrThrowArgs<ExtArgs>>): Prisma__booking_operasiClient<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Booking_operasis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {booking_operasiFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Booking_operasis
     * const booking_operasis = await prisma.booking_operasi.findMany()
     * 
     * // Get first 10 Booking_operasis
     * const booking_operasis = await prisma.booking_operasi.findMany({ take: 10 })
     * 
     * // Only select the `no_rawat`
     * const booking_operasiWithNo_rawatOnly = await prisma.booking_operasi.findMany({ select: { no_rawat: true } })
     * 
     */
    findMany<T extends booking_operasiFindManyArgs>(args?: SelectSubset<T, booking_operasiFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Booking_operasi.
     * @param {booking_operasiCreateArgs} args - Arguments to create a Booking_operasi.
     * @example
     * // Create one Booking_operasi
     * const Booking_operasi = await prisma.booking_operasi.create({
     *   data: {
     *     // ... data to create a Booking_operasi
     *   }
     * })
     * 
     */
    create<T extends booking_operasiCreateArgs>(args: SelectSubset<T, booking_operasiCreateArgs<ExtArgs>>): Prisma__booking_operasiClient<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Booking_operasis.
     * @param {booking_operasiCreateManyArgs} args - Arguments to create many Booking_operasis.
     * @example
     * // Create many Booking_operasis
     * const booking_operasi = await prisma.booking_operasi.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends booking_operasiCreateManyArgs>(args?: SelectSubset<T, booking_operasiCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Booking_operasi.
     * @param {booking_operasiDeleteArgs} args - Arguments to delete one Booking_operasi.
     * @example
     * // Delete one Booking_operasi
     * const Booking_operasi = await prisma.booking_operasi.delete({
     *   where: {
     *     // ... filter to delete one Booking_operasi
     *   }
     * })
     * 
     */
    delete<T extends booking_operasiDeleteArgs>(args: SelectSubset<T, booking_operasiDeleteArgs<ExtArgs>>): Prisma__booking_operasiClient<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Booking_operasi.
     * @param {booking_operasiUpdateArgs} args - Arguments to update one Booking_operasi.
     * @example
     * // Update one Booking_operasi
     * const booking_operasi = await prisma.booking_operasi.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends booking_operasiUpdateArgs>(args: SelectSubset<T, booking_operasiUpdateArgs<ExtArgs>>): Prisma__booking_operasiClient<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Booking_operasis.
     * @param {booking_operasiDeleteManyArgs} args - Arguments to filter Booking_operasis to delete.
     * @example
     * // Delete a few Booking_operasis
     * const { count } = await prisma.booking_operasi.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends booking_operasiDeleteManyArgs>(args?: SelectSubset<T, booking_operasiDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Booking_operasis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {booking_operasiUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Booking_operasis
     * const booking_operasi = await prisma.booking_operasi.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends booking_operasiUpdateManyArgs>(args: SelectSubset<T, booking_operasiUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Booking_operasi.
     * @param {booking_operasiUpsertArgs} args - Arguments to update or create a Booking_operasi.
     * @example
     * // Update or create a Booking_operasi
     * const booking_operasi = await prisma.booking_operasi.upsert({
     *   create: {
     *     // ... data to create a Booking_operasi
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Booking_operasi we want to update
     *   }
     * })
     */
    upsert<T extends booking_operasiUpsertArgs>(args: SelectSubset<T, booking_operasiUpsertArgs<ExtArgs>>): Prisma__booking_operasiClient<$Result.GetResult<Prisma.$booking_operasiPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Booking_operasis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {booking_operasiCountArgs} args - Arguments to filter Booking_operasis to count.
     * @example
     * // Count the number of Booking_operasis
     * const count = await prisma.booking_operasi.count({
     *   where: {
     *     // ... the filter for the Booking_operasis we want to count
     *   }
     * })
    **/
    count<T extends booking_operasiCountArgs>(
      args?: Subset<T, booking_operasiCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Booking_operasiCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Booking_operasi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Booking_operasiAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Booking_operasiAggregateArgs>(args: Subset<T, Booking_operasiAggregateArgs>): Prisma.PrismaPromise<GetBooking_operasiAggregateType<T>>

    /**
     * Group by Booking_operasi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {booking_operasiGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends booking_operasiGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: booking_operasiGroupByArgs['orderBy'] }
        : { orderBy?: booking_operasiGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, booking_operasiGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBooking_operasiGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the booking_operasi model
   */
  readonly fields: booking_operasiFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for booking_operasi.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__booking_operasiClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the booking_operasi model
   */
  interface booking_operasiFieldRefs {
    readonly no_rawat: FieldRef<"booking_operasi", 'String'>
    readonly kode_paket: FieldRef<"booking_operasi", 'String'>
    readonly tanggal: FieldRef<"booking_operasi", 'DateTime'>
    readonly jam_mulai: FieldRef<"booking_operasi", 'DateTime'>
    readonly jam_selesai: FieldRef<"booking_operasi", 'DateTime'>
    readonly status: FieldRef<"booking_operasi", 'StatusBookingOperasi'>
    readonly kd_dokter: FieldRef<"booking_operasi", 'String'>
    readonly kd_ruang_ok: FieldRef<"booking_operasi", 'String'>
  }
    

  // Custom InputTypes
  /**
   * booking_operasi findUnique
   */
  export type booking_operasiFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * Filter, which booking_operasi to fetch.
     */
    where: booking_operasiWhereUniqueInput
  }

  /**
   * booking_operasi findUniqueOrThrow
   */
  export type booking_operasiFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * Filter, which booking_operasi to fetch.
     */
    where: booking_operasiWhereUniqueInput
  }

  /**
   * booking_operasi findFirst
   */
  export type booking_operasiFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * Filter, which booking_operasi to fetch.
     */
    where?: booking_operasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of booking_operasis to fetch.
     */
    orderBy?: booking_operasiOrderByWithRelationInput | booking_operasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for booking_operasis.
     */
    cursor?: booking_operasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` booking_operasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` booking_operasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of booking_operasis.
     */
    distinct?: Booking_operasiScalarFieldEnum | Booking_operasiScalarFieldEnum[]
  }

  /**
   * booking_operasi findFirstOrThrow
   */
  export type booking_operasiFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * Filter, which booking_operasi to fetch.
     */
    where?: booking_operasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of booking_operasis to fetch.
     */
    orderBy?: booking_operasiOrderByWithRelationInput | booking_operasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for booking_operasis.
     */
    cursor?: booking_operasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` booking_operasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` booking_operasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of booking_operasis.
     */
    distinct?: Booking_operasiScalarFieldEnum | Booking_operasiScalarFieldEnum[]
  }

  /**
   * booking_operasi findMany
   */
  export type booking_operasiFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * Filter, which booking_operasis to fetch.
     */
    where?: booking_operasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of booking_operasis to fetch.
     */
    orderBy?: booking_operasiOrderByWithRelationInput | booking_operasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing booking_operasis.
     */
    cursor?: booking_operasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` booking_operasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` booking_operasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of booking_operasis.
     */
    distinct?: Booking_operasiScalarFieldEnum | Booking_operasiScalarFieldEnum[]
  }

  /**
   * booking_operasi create
   */
  export type booking_operasiCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * The data needed to create a booking_operasi.
     */
    data: XOR<booking_operasiCreateInput, booking_operasiUncheckedCreateInput>
  }

  /**
   * booking_operasi createMany
   */
  export type booking_operasiCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many booking_operasis.
     */
    data: booking_operasiCreateManyInput | booking_operasiCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * booking_operasi update
   */
  export type booking_operasiUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * The data needed to update a booking_operasi.
     */
    data: XOR<booking_operasiUpdateInput, booking_operasiUncheckedUpdateInput>
    /**
     * Choose, which booking_operasi to update.
     */
    where: booking_operasiWhereUniqueInput
  }

  /**
   * booking_operasi updateMany
   */
  export type booking_operasiUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update booking_operasis.
     */
    data: XOR<booking_operasiUpdateManyMutationInput, booking_operasiUncheckedUpdateManyInput>
    /**
     * Filter which booking_operasis to update
     */
    where?: booking_operasiWhereInput
    /**
     * Limit how many booking_operasis to update.
     */
    limit?: number
  }

  /**
   * booking_operasi upsert
   */
  export type booking_operasiUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * The filter to search for the booking_operasi to update in case it exists.
     */
    where: booking_operasiWhereUniqueInput
    /**
     * In case the booking_operasi found by the `where` argument doesn't exist, create a new booking_operasi with this data.
     */
    create: XOR<booking_operasiCreateInput, booking_operasiUncheckedCreateInput>
    /**
     * In case the booking_operasi was found with the provided `where` argument, update it with this data.
     */
    update: XOR<booking_operasiUpdateInput, booking_operasiUncheckedUpdateInput>
  }

  /**
   * booking_operasi delete
   */
  export type booking_operasiDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
    /**
     * Filter which booking_operasi to delete.
     */
    where: booking_operasiWhereUniqueInput
  }

  /**
   * booking_operasi deleteMany
   */
  export type booking_operasiDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which booking_operasis to delete
     */
    where?: booking_operasiWhereInput
    /**
     * Limit how many booking_operasis to delete.
     */
    limit?: number
  }

  /**
   * booking_operasi without action
   */
  export type booking_operasiDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the booking_operasi
     */
    select?: booking_operasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the booking_operasi
     */
    omit?: booking_operasiOmit<ExtArgs> | null
  }


  /**
   * Model databarang
   */

  export type AggregateDatabarang = {
    _count: DatabarangCountAggregateOutputType | null
    _avg: DatabarangAvgAggregateOutputType | null
    _sum: DatabarangSumAggregateOutputType | null
    _min: DatabarangMinAggregateOutputType | null
    _max: DatabarangMaxAggregateOutputType | null
  }

  export type DatabarangAvgAggregateOutputType = {
    dasar: number | null
    h_beli: number | null
    ralan: number | null
    kelas1: number | null
    kelas2: number | null
    kelas3: number | null
    utama: number | null
    vip: number | null
    vvip: number | null
    beliluar: number | null
    jualbebas: number | null
    karyawan: number | null
    stokminimal: number | null
    isi: number | null
    kapasitas: number | null
  }

  export type DatabarangSumAggregateOutputType = {
    dasar: number | null
    h_beli: number | null
    ralan: number | null
    kelas1: number | null
    kelas2: number | null
    kelas3: number | null
    utama: number | null
    vip: number | null
    vvip: number | null
    beliluar: number | null
    jualbebas: number | null
    karyawan: number | null
    stokminimal: number | null
    isi: number | null
    kapasitas: number | null
  }

  export type DatabarangMinAggregateOutputType = {
    kode_brng: string | null
    nama_brng: string | null
    kode_satbesar: string | null
    kode_sat: string | null
    letak_barang: string | null
    dasar: number | null
    h_beli: number | null
    ralan: number | null
    kelas1: number | null
    kelas2: number | null
    kelas3: number | null
    utama: number | null
    vip: number | null
    vvip: number | null
    beliluar: number | null
    jualbebas: number | null
    karyawan: number | null
    stokminimal: number | null
    kdjns: string | null
    isi: number | null
    kapasitas: number | null
    expire: Date | null
    status: $Enums.StatusBarang | null
    kode_industri: string | null
    kode_kategori: string | null
    kode_golongan: string | null
  }

  export type DatabarangMaxAggregateOutputType = {
    kode_brng: string | null
    nama_brng: string | null
    kode_satbesar: string | null
    kode_sat: string | null
    letak_barang: string | null
    dasar: number | null
    h_beli: number | null
    ralan: number | null
    kelas1: number | null
    kelas2: number | null
    kelas3: number | null
    utama: number | null
    vip: number | null
    vvip: number | null
    beliluar: number | null
    jualbebas: number | null
    karyawan: number | null
    stokminimal: number | null
    kdjns: string | null
    isi: number | null
    kapasitas: number | null
    expire: Date | null
    status: $Enums.StatusBarang | null
    kode_industri: string | null
    kode_kategori: string | null
    kode_golongan: string | null
  }

  export type DatabarangCountAggregateOutputType = {
    kode_brng: number
    nama_brng: number
    kode_satbesar: number
    kode_sat: number
    letak_barang: number
    dasar: number
    h_beli: number
    ralan: number
    kelas1: number
    kelas2: number
    kelas3: number
    utama: number
    vip: number
    vvip: number
    beliluar: number
    jualbebas: number
    karyawan: number
    stokminimal: number
    kdjns: number
    isi: number
    kapasitas: number
    expire: number
    status: number
    kode_industri: number
    kode_kategori: number
    kode_golongan: number
    _all: number
  }


  export type DatabarangAvgAggregateInputType = {
    dasar?: true
    h_beli?: true
    ralan?: true
    kelas1?: true
    kelas2?: true
    kelas3?: true
    utama?: true
    vip?: true
    vvip?: true
    beliluar?: true
    jualbebas?: true
    karyawan?: true
    stokminimal?: true
    isi?: true
    kapasitas?: true
  }

  export type DatabarangSumAggregateInputType = {
    dasar?: true
    h_beli?: true
    ralan?: true
    kelas1?: true
    kelas2?: true
    kelas3?: true
    utama?: true
    vip?: true
    vvip?: true
    beliluar?: true
    jualbebas?: true
    karyawan?: true
    stokminimal?: true
    isi?: true
    kapasitas?: true
  }

  export type DatabarangMinAggregateInputType = {
    kode_brng?: true
    nama_brng?: true
    kode_satbesar?: true
    kode_sat?: true
    letak_barang?: true
    dasar?: true
    h_beli?: true
    ralan?: true
    kelas1?: true
    kelas2?: true
    kelas3?: true
    utama?: true
    vip?: true
    vvip?: true
    beliluar?: true
    jualbebas?: true
    karyawan?: true
    stokminimal?: true
    kdjns?: true
    isi?: true
    kapasitas?: true
    expire?: true
    status?: true
    kode_industri?: true
    kode_kategori?: true
    kode_golongan?: true
  }

  export type DatabarangMaxAggregateInputType = {
    kode_brng?: true
    nama_brng?: true
    kode_satbesar?: true
    kode_sat?: true
    letak_barang?: true
    dasar?: true
    h_beli?: true
    ralan?: true
    kelas1?: true
    kelas2?: true
    kelas3?: true
    utama?: true
    vip?: true
    vvip?: true
    beliluar?: true
    jualbebas?: true
    karyawan?: true
    stokminimal?: true
    kdjns?: true
    isi?: true
    kapasitas?: true
    expire?: true
    status?: true
    kode_industri?: true
    kode_kategori?: true
    kode_golongan?: true
  }

  export type DatabarangCountAggregateInputType = {
    kode_brng?: true
    nama_brng?: true
    kode_satbesar?: true
    kode_sat?: true
    letak_barang?: true
    dasar?: true
    h_beli?: true
    ralan?: true
    kelas1?: true
    kelas2?: true
    kelas3?: true
    utama?: true
    vip?: true
    vvip?: true
    beliluar?: true
    jualbebas?: true
    karyawan?: true
    stokminimal?: true
    kdjns?: true
    isi?: true
    kapasitas?: true
    expire?: true
    status?: true
    kode_industri?: true
    kode_kategori?: true
    kode_golongan?: true
    _all?: true
  }

  export type DatabarangAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which databarang to aggregate.
     */
    where?: databarangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of databarangs to fetch.
     */
    orderBy?: databarangOrderByWithRelationInput | databarangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: databarangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` databarangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` databarangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned databarangs
    **/
    _count?: true | DatabarangCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DatabarangAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DatabarangSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DatabarangMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DatabarangMaxAggregateInputType
  }

  export type GetDatabarangAggregateType<T extends DatabarangAggregateArgs> = {
        [P in keyof T & keyof AggregateDatabarang]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDatabarang[P]>
      : GetScalarType<T[P], AggregateDatabarang[P]>
  }




  export type databarangGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: databarangWhereInput
    orderBy?: databarangOrderByWithAggregationInput | databarangOrderByWithAggregationInput[]
    by: DatabarangScalarFieldEnum[] | DatabarangScalarFieldEnum
    having?: databarangScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DatabarangCountAggregateInputType | true
    _avg?: DatabarangAvgAggregateInputType
    _sum?: DatabarangSumAggregateInputType
    _min?: DatabarangMinAggregateInputType
    _max?: DatabarangMaxAggregateInputType
  }

  export type DatabarangGroupByOutputType = {
    kode_brng: string
    nama_brng: string
    kode_satbesar: string
    kode_sat: string
    letak_barang: string
    dasar: number
    h_beli: number
    ralan: number
    kelas1: number
    kelas2: number
    kelas3: number
    utama: number
    vip: number
    vvip: number
    beliluar: number
    jualbebas: number
    karyawan: number
    stokminimal: number
    kdjns: string
    isi: number
    kapasitas: number
    expire: Date
    status: $Enums.StatusBarang
    kode_industri: string
    kode_kategori: string
    kode_golongan: string
    _count: DatabarangCountAggregateOutputType | null
    _avg: DatabarangAvgAggregateOutputType | null
    _sum: DatabarangSumAggregateOutputType | null
    _min: DatabarangMinAggregateOutputType | null
    _max: DatabarangMaxAggregateOutputType | null
  }

  type GetDatabarangGroupByPayload<T extends databarangGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DatabarangGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DatabarangGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DatabarangGroupByOutputType[P]>
            : GetScalarType<T[P], DatabarangGroupByOutputType[P]>
        }
      >
    >


  export type databarangSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    kode_brng?: boolean
    nama_brng?: boolean
    kode_satbesar?: boolean
    kode_sat?: boolean
    letak_barang?: boolean
    dasar?: boolean
    h_beli?: boolean
    ralan?: boolean
    kelas1?: boolean
    kelas2?: boolean
    kelas3?: boolean
    utama?: boolean
    vip?: boolean
    vvip?: boolean
    beliluar?: boolean
    jualbebas?: boolean
    karyawan?: boolean
    stokminimal?: boolean
    kdjns?: boolean
    isi?: boolean
    kapasitas?: boolean
    expire?: boolean
    status?: boolean
    kode_industri?: boolean
    kode_kategori?: boolean
    kode_golongan?: boolean
  }, ExtArgs["result"]["databarang"]>



  export type databarangSelectScalar = {
    kode_brng?: boolean
    nama_brng?: boolean
    kode_satbesar?: boolean
    kode_sat?: boolean
    letak_barang?: boolean
    dasar?: boolean
    h_beli?: boolean
    ralan?: boolean
    kelas1?: boolean
    kelas2?: boolean
    kelas3?: boolean
    utama?: boolean
    vip?: boolean
    vvip?: boolean
    beliluar?: boolean
    jualbebas?: boolean
    karyawan?: boolean
    stokminimal?: boolean
    kdjns?: boolean
    isi?: boolean
    kapasitas?: boolean
    expire?: boolean
    status?: boolean
    kode_industri?: boolean
    kode_kategori?: boolean
    kode_golongan?: boolean
  }

  export type databarangOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"kode_brng" | "nama_brng" | "kode_satbesar" | "kode_sat" | "letak_barang" | "dasar" | "h_beli" | "ralan" | "kelas1" | "kelas2" | "kelas3" | "utama" | "vip" | "vvip" | "beliluar" | "jualbebas" | "karyawan" | "stokminimal" | "kdjns" | "isi" | "kapasitas" | "expire" | "status" | "kode_industri" | "kode_kategori" | "kode_golongan", ExtArgs["result"]["databarang"]>

  export type $databarangPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "databarang"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      kode_brng: string
      nama_brng: string
      kode_satbesar: string
      kode_sat: string
      letak_barang: string
      dasar: number
      h_beli: number
      ralan: number
      kelas1: number
      kelas2: number
      kelas3: number
      utama: number
      vip: number
      vvip: number
      beliluar: number
      jualbebas: number
      karyawan: number
      stokminimal: number
      kdjns: string
      isi: number
      kapasitas: number
      expire: Date
      status: $Enums.StatusBarang
      kode_industri: string
      kode_kategori: string
      kode_golongan: string
    }, ExtArgs["result"]["databarang"]>
    composites: {}
  }

  type databarangGetPayload<S extends boolean | null | undefined | databarangDefaultArgs> = $Result.GetResult<Prisma.$databarangPayload, S>

  type databarangCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<databarangFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DatabarangCountAggregateInputType | true
    }

  export interface databarangDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['databarang'], meta: { name: 'databarang' } }
    /**
     * Find zero or one Databarang that matches the filter.
     * @param {databarangFindUniqueArgs} args - Arguments to find a Databarang
     * @example
     * // Get one Databarang
     * const databarang = await prisma.databarang.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends databarangFindUniqueArgs>(args: SelectSubset<T, databarangFindUniqueArgs<ExtArgs>>): Prisma__databarangClient<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Databarang that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {databarangFindUniqueOrThrowArgs} args - Arguments to find a Databarang
     * @example
     * // Get one Databarang
     * const databarang = await prisma.databarang.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends databarangFindUniqueOrThrowArgs>(args: SelectSubset<T, databarangFindUniqueOrThrowArgs<ExtArgs>>): Prisma__databarangClient<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Databarang that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {databarangFindFirstArgs} args - Arguments to find a Databarang
     * @example
     * // Get one Databarang
     * const databarang = await prisma.databarang.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends databarangFindFirstArgs>(args?: SelectSubset<T, databarangFindFirstArgs<ExtArgs>>): Prisma__databarangClient<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Databarang that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {databarangFindFirstOrThrowArgs} args - Arguments to find a Databarang
     * @example
     * // Get one Databarang
     * const databarang = await prisma.databarang.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends databarangFindFirstOrThrowArgs>(args?: SelectSubset<T, databarangFindFirstOrThrowArgs<ExtArgs>>): Prisma__databarangClient<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Databarangs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {databarangFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Databarangs
     * const databarangs = await prisma.databarang.findMany()
     * 
     * // Get first 10 Databarangs
     * const databarangs = await prisma.databarang.findMany({ take: 10 })
     * 
     * // Only select the `kode_brng`
     * const databarangWithKode_brngOnly = await prisma.databarang.findMany({ select: { kode_brng: true } })
     * 
     */
    findMany<T extends databarangFindManyArgs>(args?: SelectSubset<T, databarangFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Databarang.
     * @param {databarangCreateArgs} args - Arguments to create a Databarang.
     * @example
     * // Create one Databarang
     * const Databarang = await prisma.databarang.create({
     *   data: {
     *     // ... data to create a Databarang
     *   }
     * })
     * 
     */
    create<T extends databarangCreateArgs>(args: SelectSubset<T, databarangCreateArgs<ExtArgs>>): Prisma__databarangClient<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Databarangs.
     * @param {databarangCreateManyArgs} args - Arguments to create many Databarangs.
     * @example
     * // Create many Databarangs
     * const databarang = await prisma.databarang.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends databarangCreateManyArgs>(args?: SelectSubset<T, databarangCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Databarang.
     * @param {databarangDeleteArgs} args - Arguments to delete one Databarang.
     * @example
     * // Delete one Databarang
     * const Databarang = await prisma.databarang.delete({
     *   where: {
     *     // ... filter to delete one Databarang
     *   }
     * })
     * 
     */
    delete<T extends databarangDeleteArgs>(args: SelectSubset<T, databarangDeleteArgs<ExtArgs>>): Prisma__databarangClient<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Databarang.
     * @param {databarangUpdateArgs} args - Arguments to update one Databarang.
     * @example
     * // Update one Databarang
     * const databarang = await prisma.databarang.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends databarangUpdateArgs>(args: SelectSubset<T, databarangUpdateArgs<ExtArgs>>): Prisma__databarangClient<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Databarangs.
     * @param {databarangDeleteManyArgs} args - Arguments to filter Databarangs to delete.
     * @example
     * // Delete a few Databarangs
     * const { count } = await prisma.databarang.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends databarangDeleteManyArgs>(args?: SelectSubset<T, databarangDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Databarangs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {databarangUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Databarangs
     * const databarang = await prisma.databarang.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends databarangUpdateManyArgs>(args: SelectSubset<T, databarangUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Databarang.
     * @param {databarangUpsertArgs} args - Arguments to update or create a Databarang.
     * @example
     * // Update or create a Databarang
     * const databarang = await prisma.databarang.upsert({
     *   create: {
     *     // ... data to create a Databarang
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Databarang we want to update
     *   }
     * })
     */
    upsert<T extends databarangUpsertArgs>(args: SelectSubset<T, databarangUpsertArgs<ExtArgs>>): Prisma__databarangClient<$Result.GetResult<Prisma.$databarangPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Databarangs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {databarangCountArgs} args - Arguments to filter Databarangs to count.
     * @example
     * // Count the number of Databarangs
     * const count = await prisma.databarang.count({
     *   where: {
     *     // ... the filter for the Databarangs we want to count
     *   }
     * })
    **/
    count<T extends databarangCountArgs>(
      args?: Subset<T, databarangCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DatabarangCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Databarang.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DatabarangAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DatabarangAggregateArgs>(args: Subset<T, DatabarangAggregateArgs>): Prisma.PrismaPromise<GetDatabarangAggregateType<T>>

    /**
     * Group by Databarang.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {databarangGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends databarangGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: databarangGroupByArgs['orderBy'] }
        : { orderBy?: databarangGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, databarangGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDatabarangGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the databarang model
   */
  readonly fields: databarangFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for databarang.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__databarangClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the databarang model
   */
  interface databarangFieldRefs {
    readonly kode_brng: FieldRef<"databarang", 'String'>
    readonly nama_brng: FieldRef<"databarang", 'String'>
    readonly kode_satbesar: FieldRef<"databarang", 'String'>
    readonly kode_sat: FieldRef<"databarang", 'String'>
    readonly letak_barang: FieldRef<"databarang", 'String'>
    readonly dasar: FieldRef<"databarang", 'Float'>
    readonly h_beli: FieldRef<"databarang", 'Float'>
    readonly ralan: FieldRef<"databarang", 'Float'>
    readonly kelas1: FieldRef<"databarang", 'Float'>
    readonly kelas2: FieldRef<"databarang", 'Float'>
    readonly kelas3: FieldRef<"databarang", 'Float'>
    readonly utama: FieldRef<"databarang", 'Float'>
    readonly vip: FieldRef<"databarang", 'Float'>
    readonly vvip: FieldRef<"databarang", 'Float'>
    readonly beliluar: FieldRef<"databarang", 'Float'>
    readonly jualbebas: FieldRef<"databarang", 'Float'>
    readonly karyawan: FieldRef<"databarang", 'Float'>
    readonly stokminimal: FieldRef<"databarang", 'Float'>
    readonly kdjns: FieldRef<"databarang", 'String'>
    readonly isi: FieldRef<"databarang", 'Float'>
    readonly kapasitas: FieldRef<"databarang", 'Float'>
    readonly expire: FieldRef<"databarang", 'DateTime'>
    readonly status: FieldRef<"databarang", 'StatusBarang'>
    readonly kode_industri: FieldRef<"databarang", 'String'>
    readonly kode_kategori: FieldRef<"databarang", 'String'>
    readonly kode_golongan: FieldRef<"databarang", 'String'>
  }
    

  // Custom InputTypes
  /**
   * databarang findUnique
   */
  export type databarangFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * Filter, which databarang to fetch.
     */
    where: databarangWhereUniqueInput
  }

  /**
   * databarang findUniqueOrThrow
   */
  export type databarangFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * Filter, which databarang to fetch.
     */
    where: databarangWhereUniqueInput
  }

  /**
   * databarang findFirst
   */
  export type databarangFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * Filter, which databarang to fetch.
     */
    where?: databarangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of databarangs to fetch.
     */
    orderBy?: databarangOrderByWithRelationInput | databarangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for databarangs.
     */
    cursor?: databarangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` databarangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` databarangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of databarangs.
     */
    distinct?: DatabarangScalarFieldEnum | DatabarangScalarFieldEnum[]
  }

  /**
   * databarang findFirstOrThrow
   */
  export type databarangFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * Filter, which databarang to fetch.
     */
    where?: databarangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of databarangs to fetch.
     */
    orderBy?: databarangOrderByWithRelationInput | databarangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for databarangs.
     */
    cursor?: databarangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` databarangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` databarangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of databarangs.
     */
    distinct?: DatabarangScalarFieldEnum | DatabarangScalarFieldEnum[]
  }

  /**
   * databarang findMany
   */
  export type databarangFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * Filter, which databarangs to fetch.
     */
    where?: databarangWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of databarangs to fetch.
     */
    orderBy?: databarangOrderByWithRelationInput | databarangOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing databarangs.
     */
    cursor?: databarangWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` databarangs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` databarangs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of databarangs.
     */
    distinct?: DatabarangScalarFieldEnum | DatabarangScalarFieldEnum[]
  }

  /**
   * databarang create
   */
  export type databarangCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * The data needed to create a databarang.
     */
    data: XOR<databarangCreateInput, databarangUncheckedCreateInput>
  }

  /**
   * databarang createMany
   */
  export type databarangCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many databarangs.
     */
    data: databarangCreateManyInput | databarangCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * databarang update
   */
  export type databarangUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * The data needed to update a databarang.
     */
    data: XOR<databarangUpdateInput, databarangUncheckedUpdateInput>
    /**
     * Choose, which databarang to update.
     */
    where: databarangWhereUniqueInput
  }

  /**
   * databarang updateMany
   */
  export type databarangUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update databarangs.
     */
    data: XOR<databarangUpdateManyMutationInput, databarangUncheckedUpdateManyInput>
    /**
     * Filter which databarangs to update
     */
    where?: databarangWhereInput
    /**
     * Limit how many databarangs to update.
     */
    limit?: number
  }

  /**
   * databarang upsert
   */
  export type databarangUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * The filter to search for the databarang to update in case it exists.
     */
    where: databarangWhereUniqueInput
    /**
     * In case the databarang found by the `where` argument doesn't exist, create a new databarang with this data.
     */
    create: XOR<databarangCreateInput, databarangUncheckedCreateInput>
    /**
     * In case the databarang was found with the provided `where` argument, update it with this data.
     */
    update: XOR<databarangUpdateInput, databarangUncheckedUpdateInput>
  }

  /**
   * databarang delete
   */
  export type databarangDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
    /**
     * Filter which databarang to delete.
     */
    where: databarangWhereUniqueInput
  }

  /**
   * databarang deleteMany
   */
  export type databarangDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which databarangs to delete
     */
    where?: databarangWhereInput
    /**
     * Limit how many databarangs to delete.
     */
    limit?: number
  }

  /**
   * databarang without action
   */
  export type databarangDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the databarang
     */
    select?: databarangSelect<ExtArgs> | null
    /**
     * Omit specific fields from the databarang
     */
    omit?: databarangOmit<ExtArgs> | null
  }


  /**
   * Model DataTriaseIgd
   */

  export type AggregateDataTriaseIgd = {
    _count: DataTriaseIgdCountAggregateOutputType | null
    _min: DataTriaseIgdMinAggregateOutputType | null
    _max: DataTriaseIgdMaxAggregateOutputType | null
  }

  export type DataTriaseIgdMinAggregateOutputType = {
    no_rawat: string | null
    tgl_kunjungan: Date | null
    cara_masuk: $Enums.CaraMasuk | null
    alat_transportasi: $Enums.AlatTransportasi | null
    alasan_kedatangan: $Enums.AlasanKedatangan | null
    keterangan_kedatangan: string | null
    kode_kasus: string | null
    tekanan_darah: string | null
    nadi: string | null
    pernapasan: string | null
    suhu: string | null
    saturasi_o2: string | null
    nyeri: string | null
  }

  export type DataTriaseIgdMaxAggregateOutputType = {
    no_rawat: string | null
    tgl_kunjungan: Date | null
    cara_masuk: $Enums.CaraMasuk | null
    alat_transportasi: $Enums.AlatTransportasi | null
    alasan_kedatangan: $Enums.AlasanKedatangan | null
    keterangan_kedatangan: string | null
    kode_kasus: string | null
    tekanan_darah: string | null
    nadi: string | null
    pernapasan: string | null
    suhu: string | null
    saturasi_o2: string | null
    nyeri: string | null
  }

  export type DataTriaseIgdCountAggregateOutputType = {
    no_rawat: number
    tgl_kunjungan: number
    cara_masuk: number
    alat_transportasi: number
    alasan_kedatangan: number
    keterangan_kedatangan: number
    kode_kasus: number
    tekanan_darah: number
    nadi: number
    pernapasan: number
    suhu: number
    saturasi_o2: number
    nyeri: number
    _all: number
  }


  export type DataTriaseIgdMinAggregateInputType = {
    no_rawat?: true
    tgl_kunjungan?: true
    cara_masuk?: true
    alat_transportasi?: true
    alasan_kedatangan?: true
    keterangan_kedatangan?: true
    kode_kasus?: true
    tekanan_darah?: true
    nadi?: true
    pernapasan?: true
    suhu?: true
    saturasi_o2?: true
    nyeri?: true
  }

  export type DataTriaseIgdMaxAggregateInputType = {
    no_rawat?: true
    tgl_kunjungan?: true
    cara_masuk?: true
    alat_transportasi?: true
    alasan_kedatangan?: true
    keterangan_kedatangan?: true
    kode_kasus?: true
    tekanan_darah?: true
    nadi?: true
    pernapasan?: true
    suhu?: true
    saturasi_o2?: true
    nyeri?: true
  }

  export type DataTriaseIgdCountAggregateInputType = {
    no_rawat?: true
    tgl_kunjungan?: true
    cara_masuk?: true
    alat_transportasi?: true
    alasan_kedatangan?: true
    keterangan_kedatangan?: true
    kode_kasus?: true
    tekanan_darah?: true
    nadi?: true
    pernapasan?: true
    suhu?: true
    saturasi_o2?: true
    nyeri?: true
    _all?: true
  }

  export type DataTriaseIgdAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DataTriaseIgd to aggregate.
     */
    where?: DataTriaseIgdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DataTriaseIgds to fetch.
     */
    orderBy?: DataTriaseIgdOrderByWithRelationInput | DataTriaseIgdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DataTriaseIgdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DataTriaseIgds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DataTriaseIgds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DataTriaseIgds
    **/
    _count?: true | DataTriaseIgdCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DataTriaseIgdMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DataTriaseIgdMaxAggregateInputType
  }

  export type GetDataTriaseIgdAggregateType<T extends DataTriaseIgdAggregateArgs> = {
        [P in keyof T & keyof AggregateDataTriaseIgd]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDataTriaseIgd[P]>
      : GetScalarType<T[P], AggregateDataTriaseIgd[P]>
  }




  export type DataTriaseIgdGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DataTriaseIgdWhereInput
    orderBy?: DataTriaseIgdOrderByWithAggregationInput | DataTriaseIgdOrderByWithAggregationInput[]
    by: DataTriaseIgdScalarFieldEnum[] | DataTriaseIgdScalarFieldEnum
    having?: DataTriaseIgdScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DataTriaseIgdCountAggregateInputType | true
    _min?: DataTriaseIgdMinAggregateInputType
    _max?: DataTriaseIgdMaxAggregateInputType
  }

  export type DataTriaseIgdGroupByOutputType = {
    no_rawat: string
    tgl_kunjungan: Date
    cara_masuk: $Enums.CaraMasuk
    alat_transportasi: $Enums.AlatTransportasi
    alasan_kedatangan: $Enums.AlasanKedatangan
    keterangan_kedatangan: string
    kode_kasus: string
    tekanan_darah: string
    nadi: string
    pernapasan: string
    suhu: string
    saturasi_o2: string
    nyeri: string
    _count: DataTriaseIgdCountAggregateOutputType | null
    _min: DataTriaseIgdMinAggregateOutputType | null
    _max: DataTriaseIgdMaxAggregateOutputType | null
  }

  type GetDataTriaseIgdGroupByPayload<T extends DataTriaseIgdGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DataTriaseIgdGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DataTriaseIgdGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DataTriaseIgdGroupByOutputType[P]>
            : GetScalarType<T[P], DataTriaseIgdGroupByOutputType[P]>
        }
      >
    >


  export type DataTriaseIgdSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    no_rawat?: boolean
    tgl_kunjungan?: boolean
    cara_masuk?: boolean
    alat_transportasi?: boolean
    alasan_kedatangan?: boolean
    keterangan_kedatangan?: boolean
    kode_kasus?: boolean
    tekanan_darah?: boolean
    nadi?: boolean
    pernapasan?: boolean
    suhu?: boolean
    saturasi_o2?: boolean
    nyeri?: boolean
  }, ExtArgs["result"]["dataTriaseIgd"]>



  export type DataTriaseIgdSelectScalar = {
    no_rawat?: boolean
    tgl_kunjungan?: boolean
    cara_masuk?: boolean
    alat_transportasi?: boolean
    alasan_kedatangan?: boolean
    keterangan_kedatangan?: boolean
    kode_kasus?: boolean
    tekanan_darah?: boolean
    nadi?: boolean
    pernapasan?: boolean
    suhu?: boolean
    saturasi_o2?: boolean
    nyeri?: boolean
  }

  export type DataTriaseIgdOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"no_rawat" | "tgl_kunjungan" | "cara_masuk" | "alat_transportasi" | "alasan_kedatangan" | "keterangan_kedatangan" | "kode_kasus" | "tekanan_darah" | "nadi" | "pernapasan" | "suhu" | "saturasi_o2" | "nyeri", ExtArgs["result"]["dataTriaseIgd"]>

  export type $DataTriaseIgdPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DataTriaseIgd"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      no_rawat: string
      tgl_kunjungan: Date
      cara_masuk: $Enums.CaraMasuk
      alat_transportasi: $Enums.AlatTransportasi
      alasan_kedatangan: $Enums.AlasanKedatangan
      keterangan_kedatangan: string
      kode_kasus: string
      tekanan_darah: string
      nadi: string
      pernapasan: string
      suhu: string
      saturasi_o2: string
      nyeri: string
    }, ExtArgs["result"]["dataTriaseIgd"]>
    composites: {}
  }

  type DataTriaseIgdGetPayload<S extends boolean | null | undefined | DataTriaseIgdDefaultArgs> = $Result.GetResult<Prisma.$DataTriaseIgdPayload, S>

  type DataTriaseIgdCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DataTriaseIgdFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DataTriaseIgdCountAggregateInputType | true
    }

  export interface DataTriaseIgdDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DataTriaseIgd'], meta: { name: 'DataTriaseIgd' } }
    /**
     * Find zero or one DataTriaseIgd that matches the filter.
     * @param {DataTriaseIgdFindUniqueArgs} args - Arguments to find a DataTriaseIgd
     * @example
     * // Get one DataTriaseIgd
     * const dataTriaseIgd = await prisma.dataTriaseIgd.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DataTriaseIgdFindUniqueArgs>(args: SelectSubset<T, DataTriaseIgdFindUniqueArgs<ExtArgs>>): Prisma__DataTriaseIgdClient<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DataTriaseIgd that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DataTriaseIgdFindUniqueOrThrowArgs} args - Arguments to find a DataTriaseIgd
     * @example
     * // Get one DataTriaseIgd
     * const dataTriaseIgd = await prisma.dataTriaseIgd.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DataTriaseIgdFindUniqueOrThrowArgs>(args: SelectSubset<T, DataTriaseIgdFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DataTriaseIgdClient<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DataTriaseIgd that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataTriaseIgdFindFirstArgs} args - Arguments to find a DataTriaseIgd
     * @example
     * // Get one DataTriaseIgd
     * const dataTriaseIgd = await prisma.dataTriaseIgd.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DataTriaseIgdFindFirstArgs>(args?: SelectSubset<T, DataTriaseIgdFindFirstArgs<ExtArgs>>): Prisma__DataTriaseIgdClient<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DataTriaseIgd that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataTriaseIgdFindFirstOrThrowArgs} args - Arguments to find a DataTriaseIgd
     * @example
     * // Get one DataTriaseIgd
     * const dataTriaseIgd = await prisma.dataTriaseIgd.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DataTriaseIgdFindFirstOrThrowArgs>(args?: SelectSubset<T, DataTriaseIgdFindFirstOrThrowArgs<ExtArgs>>): Prisma__DataTriaseIgdClient<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DataTriaseIgds that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataTriaseIgdFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DataTriaseIgds
     * const dataTriaseIgds = await prisma.dataTriaseIgd.findMany()
     * 
     * // Get first 10 DataTriaseIgds
     * const dataTriaseIgds = await prisma.dataTriaseIgd.findMany({ take: 10 })
     * 
     * // Only select the `no_rawat`
     * const dataTriaseIgdWithNo_rawatOnly = await prisma.dataTriaseIgd.findMany({ select: { no_rawat: true } })
     * 
     */
    findMany<T extends DataTriaseIgdFindManyArgs>(args?: SelectSubset<T, DataTriaseIgdFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DataTriaseIgd.
     * @param {DataTriaseIgdCreateArgs} args - Arguments to create a DataTriaseIgd.
     * @example
     * // Create one DataTriaseIgd
     * const DataTriaseIgd = await prisma.dataTriaseIgd.create({
     *   data: {
     *     // ... data to create a DataTriaseIgd
     *   }
     * })
     * 
     */
    create<T extends DataTriaseIgdCreateArgs>(args: SelectSubset<T, DataTriaseIgdCreateArgs<ExtArgs>>): Prisma__DataTriaseIgdClient<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DataTriaseIgds.
     * @param {DataTriaseIgdCreateManyArgs} args - Arguments to create many DataTriaseIgds.
     * @example
     * // Create many DataTriaseIgds
     * const dataTriaseIgd = await prisma.dataTriaseIgd.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DataTriaseIgdCreateManyArgs>(args?: SelectSubset<T, DataTriaseIgdCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a DataTriaseIgd.
     * @param {DataTriaseIgdDeleteArgs} args - Arguments to delete one DataTriaseIgd.
     * @example
     * // Delete one DataTriaseIgd
     * const DataTriaseIgd = await prisma.dataTriaseIgd.delete({
     *   where: {
     *     // ... filter to delete one DataTriaseIgd
     *   }
     * })
     * 
     */
    delete<T extends DataTriaseIgdDeleteArgs>(args: SelectSubset<T, DataTriaseIgdDeleteArgs<ExtArgs>>): Prisma__DataTriaseIgdClient<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DataTriaseIgd.
     * @param {DataTriaseIgdUpdateArgs} args - Arguments to update one DataTriaseIgd.
     * @example
     * // Update one DataTriaseIgd
     * const dataTriaseIgd = await prisma.dataTriaseIgd.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DataTriaseIgdUpdateArgs>(args: SelectSubset<T, DataTriaseIgdUpdateArgs<ExtArgs>>): Prisma__DataTriaseIgdClient<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DataTriaseIgds.
     * @param {DataTriaseIgdDeleteManyArgs} args - Arguments to filter DataTriaseIgds to delete.
     * @example
     * // Delete a few DataTriaseIgds
     * const { count } = await prisma.dataTriaseIgd.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DataTriaseIgdDeleteManyArgs>(args?: SelectSubset<T, DataTriaseIgdDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DataTriaseIgds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataTriaseIgdUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DataTriaseIgds
     * const dataTriaseIgd = await prisma.dataTriaseIgd.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DataTriaseIgdUpdateManyArgs>(args: SelectSubset<T, DataTriaseIgdUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one DataTriaseIgd.
     * @param {DataTriaseIgdUpsertArgs} args - Arguments to update or create a DataTriaseIgd.
     * @example
     * // Update or create a DataTriaseIgd
     * const dataTriaseIgd = await prisma.dataTriaseIgd.upsert({
     *   create: {
     *     // ... data to create a DataTriaseIgd
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DataTriaseIgd we want to update
     *   }
     * })
     */
    upsert<T extends DataTriaseIgdUpsertArgs>(args: SelectSubset<T, DataTriaseIgdUpsertArgs<ExtArgs>>): Prisma__DataTriaseIgdClient<$Result.GetResult<Prisma.$DataTriaseIgdPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DataTriaseIgds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataTriaseIgdCountArgs} args - Arguments to filter DataTriaseIgds to count.
     * @example
     * // Count the number of DataTriaseIgds
     * const count = await prisma.dataTriaseIgd.count({
     *   where: {
     *     // ... the filter for the DataTriaseIgds we want to count
     *   }
     * })
    **/
    count<T extends DataTriaseIgdCountArgs>(
      args?: Subset<T, DataTriaseIgdCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DataTriaseIgdCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DataTriaseIgd.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataTriaseIgdAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DataTriaseIgdAggregateArgs>(args: Subset<T, DataTriaseIgdAggregateArgs>): Prisma.PrismaPromise<GetDataTriaseIgdAggregateType<T>>

    /**
     * Group by DataTriaseIgd.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DataTriaseIgdGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DataTriaseIgdGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DataTriaseIgdGroupByArgs['orderBy'] }
        : { orderBy?: DataTriaseIgdGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DataTriaseIgdGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDataTriaseIgdGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DataTriaseIgd model
   */
  readonly fields: DataTriaseIgdFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DataTriaseIgd.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DataTriaseIgdClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DataTriaseIgd model
   */
  interface DataTriaseIgdFieldRefs {
    readonly no_rawat: FieldRef<"DataTriaseIgd", 'String'>
    readonly tgl_kunjungan: FieldRef<"DataTriaseIgd", 'DateTime'>
    readonly cara_masuk: FieldRef<"DataTriaseIgd", 'CaraMasuk'>
    readonly alat_transportasi: FieldRef<"DataTriaseIgd", 'AlatTransportasi'>
    readonly alasan_kedatangan: FieldRef<"DataTriaseIgd", 'AlasanKedatangan'>
    readonly keterangan_kedatangan: FieldRef<"DataTriaseIgd", 'String'>
    readonly kode_kasus: FieldRef<"DataTriaseIgd", 'String'>
    readonly tekanan_darah: FieldRef<"DataTriaseIgd", 'String'>
    readonly nadi: FieldRef<"DataTriaseIgd", 'String'>
    readonly pernapasan: FieldRef<"DataTriaseIgd", 'String'>
    readonly suhu: FieldRef<"DataTriaseIgd", 'String'>
    readonly saturasi_o2: FieldRef<"DataTriaseIgd", 'String'>
    readonly nyeri: FieldRef<"DataTriaseIgd", 'String'>
  }
    

  // Custom InputTypes
  /**
   * DataTriaseIgd findUnique
   */
  export type DataTriaseIgdFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * Filter, which DataTriaseIgd to fetch.
     */
    where: DataTriaseIgdWhereUniqueInput
  }

  /**
   * DataTriaseIgd findUniqueOrThrow
   */
  export type DataTriaseIgdFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * Filter, which DataTriaseIgd to fetch.
     */
    where: DataTriaseIgdWhereUniqueInput
  }

  /**
   * DataTriaseIgd findFirst
   */
  export type DataTriaseIgdFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * Filter, which DataTriaseIgd to fetch.
     */
    where?: DataTriaseIgdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DataTriaseIgds to fetch.
     */
    orderBy?: DataTriaseIgdOrderByWithRelationInput | DataTriaseIgdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DataTriaseIgds.
     */
    cursor?: DataTriaseIgdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DataTriaseIgds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DataTriaseIgds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DataTriaseIgds.
     */
    distinct?: DataTriaseIgdScalarFieldEnum | DataTriaseIgdScalarFieldEnum[]
  }

  /**
   * DataTriaseIgd findFirstOrThrow
   */
  export type DataTriaseIgdFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * Filter, which DataTriaseIgd to fetch.
     */
    where?: DataTriaseIgdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DataTriaseIgds to fetch.
     */
    orderBy?: DataTriaseIgdOrderByWithRelationInput | DataTriaseIgdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DataTriaseIgds.
     */
    cursor?: DataTriaseIgdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DataTriaseIgds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DataTriaseIgds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DataTriaseIgds.
     */
    distinct?: DataTriaseIgdScalarFieldEnum | DataTriaseIgdScalarFieldEnum[]
  }

  /**
   * DataTriaseIgd findMany
   */
  export type DataTriaseIgdFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * Filter, which DataTriaseIgds to fetch.
     */
    where?: DataTriaseIgdWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DataTriaseIgds to fetch.
     */
    orderBy?: DataTriaseIgdOrderByWithRelationInput | DataTriaseIgdOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DataTriaseIgds.
     */
    cursor?: DataTriaseIgdWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DataTriaseIgds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DataTriaseIgds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DataTriaseIgds.
     */
    distinct?: DataTriaseIgdScalarFieldEnum | DataTriaseIgdScalarFieldEnum[]
  }

  /**
   * DataTriaseIgd create
   */
  export type DataTriaseIgdCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * The data needed to create a DataTriaseIgd.
     */
    data: XOR<DataTriaseIgdCreateInput, DataTriaseIgdUncheckedCreateInput>
  }

  /**
   * DataTriaseIgd createMany
   */
  export type DataTriaseIgdCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DataTriaseIgds.
     */
    data: DataTriaseIgdCreateManyInput | DataTriaseIgdCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DataTriaseIgd update
   */
  export type DataTriaseIgdUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * The data needed to update a DataTriaseIgd.
     */
    data: XOR<DataTriaseIgdUpdateInput, DataTriaseIgdUncheckedUpdateInput>
    /**
     * Choose, which DataTriaseIgd to update.
     */
    where: DataTriaseIgdWhereUniqueInput
  }

  /**
   * DataTriaseIgd updateMany
   */
  export type DataTriaseIgdUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DataTriaseIgds.
     */
    data: XOR<DataTriaseIgdUpdateManyMutationInput, DataTriaseIgdUncheckedUpdateManyInput>
    /**
     * Filter which DataTriaseIgds to update
     */
    where?: DataTriaseIgdWhereInput
    /**
     * Limit how many DataTriaseIgds to update.
     */
    limit?: number
  }

  /**
   * DataTriaseIgd upsert
   */
  export type DataTriaseIgdUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * The filter to search for the DataTriaseIgd to update in case it exists.
     */
    where: DataTriaseIgdWhereUniqueInput
    /**
     * In case the DataTriaseIgd found by the `where` argument doesn't exist, create a new DataTriaseIgd with this data.
     */
    create: XOR<DataTriaseIgdCreateInput, DataTriaseIgdUncheckedCreateInput>
    /**
     * In case the DataTriaseIgd was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DataTriaseIgdUpdateInput, DataTriaseIgdUncheckedUpdateInput>
  }

  /**
   * DataTriaseIgd delete
   */
  export type DataTriaseIgdDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
    /**
     * Filter which DataTriaseIgd to delete.
     */
    where: DataTriaseIgdWhereUniqueInput
  }

  /**
   * DataTriaseIgd deleteMany
   */
  export type DataTriaseIgdDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DataTriaseIgds to delete
     */
    where?: DataTriaseIgdWhereInput
    /**
     * Limit how many DataTriaseIgds to delete.
     */
    limit?: number
  }

  /**
   * DataTriaseIgd without action
   */
  export type DataTriaseIgdDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DataTriaseIgd
     */
    select?: DataTriaseIgdSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DataTriaseIgd
     */
    omit?: DataTriaseIgdOmit<ExtArgs> | null
  }


  /**
   * Model DetailNotaInap
   */

  export type AggregateDetailNotaInap = {
    _count: DetailNotaInapCountAggregateOutputType | null
    _avg: DetailNotaInapAvgAggregateOutputType | null
    _sum: DetailNotaInapSumAggregateOutputType | null
    _min: DetailNotaInapMinAggregateOutputType | null
    _max: DetailNotaInapMaxAggregateOutputType | null
  }

  export type DetailNotaInapAvgAggregateOutputType = {
    besarPpn: number | null
    besarBayar: number | null
  }

  export type DetailNotaInapSumAggregateOutputType = {
    besarPpn: number | null
    besarBayar: number | null
  }

  export type DetailNotaInapMinAggregateOutputType = {
    noRawat: string | null
    namaBayar: string | null
    besarPpn: number | null
    besarBayar: number | null
  }

  export type DetailNotaInapMaxAggregateOutputType = {
    noRawat: string | null
    namaBayar: string | null
    besarPpn: number | null
    besarBayar: number | null
  }

  export type DetailNotaInapCountAggregateOutputType = {
    noRawat: number
    namaBayar: number
    besarPpn: number
    besarBayar: number
    _all: number
  }


  export type DetailNotaInapAvgAggregateInputType = {
    besarPpn?: true
    besarBayar?: true
  }

  export type DetailNotaInapSumAggregateInputType = {
    besarPpn?: true
    besarBayar?: true
  }

  export type DetailNotaInapMinAggregateInputType = {
    noRawat?: true
    namaBayar?: true
    besarPpn?: true
    besarBayar?: true
  }

  export type DetailNotaInapMaxAggregateInputType = {
    noRawat?: true
    namaBayar?: true
    besarPpn?: true
    besarBayar?: true
  }

  export type DetailNotaInapCountAggregateInputType = {
    noRawat?: true
    namaBayar?: true
    besarPpn?: true
    besarBayar?: true
    _all?: true
  }

  export type DetailNotaInapAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DetailNotaInap to aggregate.
     */
    where?: DetailNotaInapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DetailNotaInaps to fetch.
     */
    orderBy?: DetailNotaInapOrderByWithRelationInput | DetailNotaInapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DetailNotaInapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DetailNotaInaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DetailNotaInaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DetailNotaInaps
    **/
    _count?: true | DetailNotaInapCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DetailNotaInapAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DetailNotaInapSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DetailNotaInapMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DetailNotaInapMaxAggregateInputType
  }

  export type GetDetailNotaInapAggregateType<T extends DetailNotaInapAggregateArgs> = {
        [P in keyof T & keyof AggregateDetailNotaInap]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDetailNotaInap[P]>
      : GetScalarType<T[P], AggregateDetailNotaInap[P]>
  }




  export type DetailNotaInapGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DetailNotaInapWhereInput
    orderBy?: DetailNotaInapOrderByWithAggregationInput | DetailNotaInapOrderByWithAggregationInput[]
    by: DetailNotaInapScalarFieldEnum[] | DetailNotaInapScalarFieldEnum
    having?: DetailNotaInapScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DetailNotaInapCountAggregateInputType | true
    _avg?: DetailNotaInapAvgAggregateInputType
    _sum?: DetailNotaInapSumAggregateInputType
    _min?: DetailNotaInapMinAggregateInputType
    _max?: DetailNotaInapMaxAggregateInputType
  }

  export type DetailNotaInapGroupByOutputType = {
    noRawat: string
    namaBayar: string
    besarPpn: number
    besarBayar: number
    _count: DetailNotaInapCountAggregateOutputType | null
    _avg: DetailNotaInapAvgAggregateOutputType | null
    _sum: DetailNotaInapSumAggregateOutputType | null
    _min: DetailNotaInapMinAggregateOutputType | null
    _max: DetailNotaInapMaxAggregateOutputType | null
  }

  type GetDetailNotaInapGroupByPayload<T extends DetailNotaInapGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DetailNotaInapGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DetailNotaInapGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DetailNotaInapGroupByOutputType[P]>
            : GetScalarType<T[P], DetailNotaInapGroupByOutputType[P]>
        }
      >
    >


  export type DetailNotaInapSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    noRawat?: boolean
    namaBayar?: boolean
    besarPpn?: boolean
    besarBayar?: boolean
    regPeriksa?: boolean | RegPeriksaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["detailNotaInap"]>



  export type DetailNotaInapSelectScalar = {
    noRawat?: boolean
    namaBayar?: boolean
    besarPpn?: boolean
    besarBayar?: boolean
  }

  export type DetailNotaInapOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"noRawat" | "namaBayar" | "besarPpn" | "besarBayar", ExtArgs["result"]["detailNotaInap"]>
  export type DetailNotaInapInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    regPeriksa?: boolean | RegPeriksaDefaultArgs<ExtArgs>
  }

  export type $DetailNotaInapPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DetailNotaInap"
    objects: {
      regPeriksa: Prisma.$RegPeriksaPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      noRawat: string
      namaBayar: string
      besarPpn: number
      besarBayar: number
    }, ExtArgs["result"]["detailNotaInap"]>
    composites: {}
  }

  type DetailNotaInapGetPayload<S extends boolean | null | undefined | DetailNotaInapDefaultArgs> = $Result.GetResult<Prisma.$DetailNotaInapPayload, S>

  type DetailNotaInapCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DetailNotaInapFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DetailNotaInapCountAggregateInputType | true
    }

  export interface DetailNotaInapDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DetailNotaInap'], meta: { name: 'DetailNotaInap' } }
    /**
     * Find zero or one DetailNotaInap that matches the filter.
     * @param {DetailNotaInapFindUniqueArgs} args - Arguments to find a DetailNotaInap
     * @example
     * // Get one DetailNotaInap
     * const detailNotaInap = await prisma.detailNotaInap.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DetailNotaInapFindUniqueArgs>(args: SelectSubset<T, DetailNotaInapFindUniqueArgs<ExtArgs>>): Prisma__DetailNotaInapClient<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DetailNotaInap that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DetailNotaInapFindUniqueOrThrowArgs} args - Arguments to find a DetailNotaInap
     * @example
     * // Get one DetailNotaInap
     * const detailNotaInap = await prisma.detailNotaInap.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DetailNotaInapFindUniqueOrThrowArgs>(args: SelectSubset<T, DetailNotaInapFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DetailNotaInapClient<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DetailNotaInap that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaInapFindFirstArgs} args - Arguments to find a DetailNotaInap
     * @example
     * // Get one DetailNotaInap
     * const detailNotaInap = await prisma.detailNotaInap.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DetailNotaInapFindFirstArgs>(args?: SelectSubset<T, DetailNotaInapFindFirstArgs<ExtArgs>>): Prisma__DetailNotaInapClient<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DetailNotaInap that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaInapFindFirstOrThrowArgs} args - Arguments to find a DetailNotaInap
     * @example
     * // Get one DetailNotaInap
     * const detailNotaInap = await prisma.detailNotaInap.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DetailNotaInapFindFirstOrThrowArgs>(args?: SelectSubset<T, DetailNotaInapFindFirstOrThrowArgs<ExtArgs>>): Prisma__DetailNotaInapClient<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DetailNotaInaps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaInapFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DetailNotaInaps
     * const detailNotaInaps = await prisma.detailNotaInap.findMany()
     * 
     * // Get first 10 DetailNotaInaps
     * const detailNotaInaps = await prisma.detailNotaInap.findMany({ take: 10 })
     * 
     * // Only select the `noRawat`
     * const detailNotaInapWithNoRawatOnly = await prisma.detailNotaInap.findMany({ select: { noRawat: true } })
     * 
     */
    findMany<T extends DetailNotaInapFindManyArgs>(args?: SelectSubset<T, DetailNotaInapFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DetailNotaInap.
     * @param {DetailNotaInapCreateArgs} args - Arguments to create a DetailNotaInap.
     * @example
     * // Create one DetailNotaInap
     * const DetailNotaInap = await prisma.detailNotaInap.create({
     *   data: {
     *     // ... data to create a DetailNotaInap
     *   }
     * })
     * 
     */
    create<T extends DetailNotaInapCreateArgs>(args: SelectSubset<T, DetailNotaInapCreateArgs<ExtArgs>>): Prisma__DetailNotaInapClient<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DetailNotaInaps.
     * @param {DetailNotaInapCreateManyArgs} args - Arguments to create many DetailNotaInaps.
     * @example
     * // Create many DetailNotaInaps
     * const detailNotaInap = await prisma.detailNotaInap.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DetailNotaInapCreateManyArgs>(args?: SelectSubset<T, DetailNotaInapCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a DetailNotaInap.
     * @param {DetailNotaInapDeleteArgs} args - Arguments to delete one DetailNotaInap.
     * @example
     * // Delete one DetailNotaInap
     * const DetailNotaInap = await prisma.detailNotaInap.delete({
     *   where: {
     *     // ... filter to delete one DetailNotaInap
     *   }
     * })
     * 
     */
    delete<T extends DetailNotaInapDeleteArgs>(args: SelectSubset<T, DetailNotaInapDeleteArgs<ExtArgs>>): Prisma__DetailNotaInapClient<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DetailNotaInap.
     * @param {DetailNotaInapUpdateArgs} args - Arguments to update one DetailNotaInap.
     * @example
     * // Update one DetailNotaInap
     * const detailNotaInap = await prisma.detailNotaInap.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DetailNotaInapUpdateArgs>(args: SelectSubset<T, DetailNotaInapUpdateArgs<ExtArgs>>): Prisma__DetailNotaInapClient<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DetailNotaInaps.
     * @param {DetailNotaInapDeleteManyArgs} args - Arguments to filter DetailNotaInaps to delete.
     * @example
     * // Delete a few DetailNotaInaps
     * const { count } = await prisma.detailNotaInap.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DetailNotaInapDeleteManyArgs>(args?: SelectSubset<T, DetailNotaInapDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DetailNotaInaps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaInapUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DetailNotaInaps
     * const detailNotaInap = await prisma.detailNotaInap.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DetailNotaInapUpdateManyArgs>(args: SelectSubset<T, DetailNotaInapUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one DetailNotaInap.
     * @param {DetailNotaInapUpsertArgs} args - Arguments to update or create a DetailNotaInap.
     * @example
     * // Update or create a DetailNotaInap
     * const detailNotaInap = await prisma.detailNotaInap.upsert({
     *   create: {
     *     // ... data to create a DetailNotaInap
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DetailNotaInap we want to update
     *   }
     * })
     */
    upsert<T extends DetailNotaInapUpsertArgs>(args: SelectSubset<T, DetailNotaInapUpsertArgs<ExtArgs>>): Prisma__DetailNotaInapClient<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DetailNotaInaps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaInapCountArgs} args - Arguments to filter DetailNotaInaps to count.
     * @example
     * // Count the number of DetailNotaInaps
     * const count = await prisma.detailNotaInap.count({
     *   where: {
     *     // ... the filter for the DetailNotaInaps we want to count
     *   }
     * })
    **/
    count<T extends DetailNotaInapCountArgs>(
      args?: Subset<T, DetailNotaInapCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DetailNotaInapCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DetailNotaInap.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaInapAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DetailNotaInapAggregateArgs>(args: Subset<T, DetailNotaInapAggregateArgs>): Prisma.PrismaPromise<GetDetailNotaInapAggregateType<T>>

    /**
     * Group by DetailNotaInap.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaInapGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DetailNotaInapGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DetailNotaInapGroupByArgs['orderBy'] }
        : { orderBy?: DetailNotaInapGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DetailNotaInapGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDetailNotaInapGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DetailNotaInap model
   */
  readonly fields: DetailNotaInapFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DetailNotaInap.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DetailNotaInapClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    regPeriksa<T extends RegPeriksaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RegPeriksaDefaultArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DetailNotaInap model
   */
  interface DetailNotaInapFieldRefs {
    readonly noRawat: FieldRef<"DetailNotaInap", 'String'>
    readonly namaBayar: FieldRef<"DetailNotaInap", 'String'>
    readonly besarPpn: FieldRef<"DetailNotaInap", 'Float'>
    readonly besarBayar: FieldRef<"DetailNotaInap", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * DetailNotaInap findUnique
   */
  export type DetailNotaInapFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaInap to fetch.
     */
    where: DetailNotaInapWhereUniqueInput
  }

  /**
   * DetailNotaInap findUniqueOrThrow
   */
  export type DetailNotaInapFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaInap to fetch.
     */
    where: DetailNotaInapWhereUniqueInput
  }

  /**
   * DetailNotaInap findFirst
   */
  export type DetailNotaInapFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaInap to fetch.
     */
    where?: DetailNotaInapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DetailNotaInaps to fetch.
     */
    orderBy?: DetailNotaInapOrderByWithRelationInput | DetailNotaInapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DetailNotaInaps.
     */
    cursor?: DetailNotaInapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DetailNotaInaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DetailNotaInaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DetailNotaInaps.
     */
    distinct?: DetailNotaInapScalarFieldEnum | DetailNotaInapScalarFieldEnum[]
  }

  /**
   * DetailNotaInap findFirstOrThrow
   */
  export type DetailNotaInapFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaInap to fetch.
     */
    where?: DetailNotaInapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DetailNotaInaps to fetch.
     */
    orderBy?: DetailNotaInapOrderByWithRelationInput | DetailNotaInapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DetailNotaInaps.
     */
    cursor?: DetailNotaInapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DetailNotaInaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DetailNotaInaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DetailNotaInaps.
     */
    distinct?: DetailNotaInapScalarFieldEnum | DetailNotaInapScalarFieldEnum[]
  }

  /**
   * DetailNotaInap findMany
   */
  export type DetailNotaInapFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaInaps to fetch.
     */
    where?: DetailNotaInapWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DetailNotaInaps to fetch.
     */
    orderBy?: DetailNotaInapOrderByWithRelationInput | DetailNotaInapOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DetailNotaInaps.
     */
    cursor?: DetailNotaInapWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DetailNotaInaps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DetailNotaInaps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DetailNotaInaps.
     */
    distinct?: DetailNotaInapScalarFieldEnum | DetailNotaInapScalarFieldEnum[]
  }

  /**
   * DetailNotaInap create
   */
  export type DetailNotaInapCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * The data needed to create a DetailNotaInap.
     */
    data: XOR<DetailNotaInapCreateInput, DetailNotaInapUncheckedCreateInput>
  }

  /**
   * DetailNotaInap createMany
   */
  export type DetailNotaInapCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DetailNotaInaps.
     */
    data: DetailNotaInapCreateManyInput | DetailNotaInapCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DetailNotaInap update
   */
  export type DetailNotaInapUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * The data needed to update a DetailNotaInap.
     */
    data: XOR<DetailNotaInapUpdateInput, DetailNotaInapUncheckedUpdateInput>
    /**
     * Choose, which DetailNotaInap to update.
     */
    where: DetailNotaInapWhereUniqueInput
  }

  /**
   * DetailNotaInap updateMany
   */
  export type DetailNotaInapUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DetailNotaInaps.
     */
    data: XOR<DetailNotaInapUpdateManyMutationInput, DetailNotaInapUncheckedUpdateManyInput>
    /**
     * Filter which DetailNotaInaps to update
     */
    where?: DetailNotaInapWhereInput
    /**
     * Limit how many DetailNotaInaps to update.
     */
    limit?: number
  }

  /**
   * DetailNotaInap upsert
   */
  export type DetailNotaInapUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * The filter to search for the DetailNotaInap to update in case it exists.
     */
    where: DetailNotaInapWhereUniqueInput
    /**
     * In case the DetailNotaInap found by the `where` argument doesn't exist, create a new DetailNotaInap with this data.
     */
    create: XOR<DetailNotaInapCreateInput, DetailNotaInapUncheckedCreateInput>
    /**
     * In case the DetailNotaInap was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DetailNotaInapUpdateInput, DetailNotaInapUncheckedUpdateInput>
  }

  /**
   * DetailNotaInap delete
   */
  export type DetailNotaInapDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    /**
     * Filter which DetailNotaInap to delete.
     */
    where: DetailNotaInapWhereUniqueInput
  }

  /**
   * DetailNotaInap deleteMany
   */
  export type DetailNotaInapDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DetailNotaInaps to delete
     */
    where?: DetailNotaInapWhereInput
    /**
     * Limit how many DetailNotaInaps to delete.
     */
    limit?: number
  }

  /**
   * DetailNotaInap without action
   */
  export type DetailNotaInapDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
  }


  /**
   * Model DetailNotaJalan
   */

  export type AggregateDetailNotaJalan = {
    _count: DetailNotaJalanCountAggregateOutputType | null
    _avg: DetailNotaJalanAvgAggregateOutputType | null
    _sum: DetailNotaJalanSumAggregateOutputType | null
    _min: DetailNotaJalanMinAggregateOutputType | null
    _max: DetailNotaJalanMaxAggregateOutputType | null
  }

  export type DetailNotaJalanAvgAggregateOutputType = {
    besarppn: number | null
    besarBayar: number | null
  }

  export type DetailNotaJalanSumAggregateOutputType = {
    besarppn: number | null
    besarBayar: number | null
  }

  export type DetailNotaJalanMinAggregateOutputType = {
    noRawat: string | null
    namaBayar: string | null
    besarppn: number | null
    besarBayar: number | null
  }

  export type DetailNotaJalanMaxAggregateOutputType = {
    noRawat: string | null
    namaBayar: string | null
    besarppn: number | null
    besarBayar: number | null
  }

  export type DetailNotaJalanCountAggregateOutputType = {
    noRawat: number
    namaBayar: number
    besarppn: number
    besarBayar: number
    _all: number
  }


  export type DetailNotaJalanAvgAggregateInputType = {
    besarppn?: true
    besarBayar?: true
  }

  export type DetailNotaJalanSumAggregateInputType = {
    besarppn?: true
    besarBayar?: true
  }

  export type DetailNotaJalanMinAggregateInputType = {
    noRawat?: true
    namaBayar?: true
    besarppn?: true
    besarBayar?: true
  }

  export type DetailNotaJalanMaxAggregateInputType = {
    noRawat?: true
    namaBayar?: true
    besarppn?: true
    besarBayar?: true
  }

  export type DetailNotaJalanCountAggregateInputType = {
    noRawat?: true
    namaBayar?: true
    besarppn?: true
    besarBayar?: true
    _all?: true
  }

  export type DetailNotaJalanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DetailNotaJalan to aggregate.
     */
    where?: DetailNotaJalanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DetailNotaJalans to fetch.
     */
    orderBy?: DetailNotaJalanOrderByWithRelationInput | DetailNotaJalanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DetailNotaJalanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DetailNotaJalans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DetailNotaJalans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DetailNotaJalans
    **/
    _count?: true | DetailNotaJalanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DetailNotaJalanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DetailNotaJalanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DetailNotaJalanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DetailNotaJalanMaxAggregateInputType
  }

  export type GetDetailNotaJalanAggregateType<T extends DetailNotaJalanAggregateArgs> = {
        [P in keyof T & keyof AggregateDetailNotaJalan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDetailNotaJalan[P]>
      : GetScalarType<T[P], AggregateDetailNotaJalan[P]>
  }




  export type DetailNotaJalanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DetailNotaJalanWhereInput
    orderBy?: DetailNotaJalanOrderByWithAggregationInput | DetailNotaJalanOrderByWithAggregationInput[]
    by: DetailNotaJalanScalarFieldEnum[] | DetailNotaJalanScalarFieldEnum
    having?: DetailNotaJalanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DetailNotaJalanCountAggregateInputType | true
    _avg?: DetailNotaJalanAvgAggregateInputType
    _sum?: DetailNotaJalanSumAggregateInputType
    _min?: DetailNotaJalanMinAggregateInputType
    _max?: DetailNotaJalanMaxAggregateInputType
  }

  export type DetailNotaJalanGroupByOutputType = {
    noRawat: string
    namaBayar: string
    besarppn: number
    besarBayar: number
    _count: DetailNotaJalanCountAggregateOutputType | null
    _avg: DetailNotaJalanAvgAggregateOutputType | null
    _sum: DetailNotaJalanSumAggregateOutputType | null
    _min: DetailNotaJalanMinAggregateOutputType | null
    _max: DetailNotaJalanMaxAggregateOutputType | null
  }

  type GetDetailNotaJalanGroupByPayload<T extends DetailNotaJalanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DetailNotaJalanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DetailNotaJalanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DetailNotaJalanGroupByOutputType[P]>
            : GetScalarType<T[P], DetailNotaJalanGroupByOutputType[P]>
        }
      >
    >


  export type DetailNotaJalanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    noRawat?: boolean
    namaBayar?: boolean
    besarppn?: boolean
    besarBayar?: boolean
    regPeriksa?: boolean | RegPeriksaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["detailNotaJalan"]>



  export type DetailNotaJalanSelectScalar = {
    noRawat?: boolean
    namaBayar?: boolean
    besarppn?: boolean
    besarBayar?: boolean
  }

  export type DetailNotaJalanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"noRawat" | "namaBayar" | "besarppn" | "besarBayar", ExtArgs["result"]["detailNotaJalan"]>
  export type DetailNotaJalanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    regPeriksa?: boolean | RegPeriksaDefaultArgs<ExtArgs>
  }

  export type $DetailNotaJalanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DetailNotaJalan"
    objects: {
      regPeriksa: Prisma.$RegPeriksaPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      noRawat: string
      namaBayar: string
      besarppn: number
      besarBayar: number
    }, ExtArgs["result"]["detailNotaJalan"]>
    composites: {}
  }

  type DetailNotaJalanGetPayload<S extends boolean | null | undefined | DetailNotaJalanDefaultArgs> = $Result.GetResult<Prisma.$DetailNotaJalanPayload, S>

  type DetailNotaJalanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DetailNotaJalanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DetailNotaJalanCountAggregateInputType | true
    }

  export interface DetailNotaJalanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DetailNotaJalan'], meta: { name: 'DetailNotaJalan' } }
    /**
     * Find zero or one DetailNotaJalan that matches the filter.
     * @param {DetailNotaJalanFindUniqueArgs} args - Arguments to find a DetailNotaJalan
     * @example
     * // Get one DetailNotaJalan
     * const detailNotaJalan = await prisma.detailNotaJalan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DetailNotaJalanFindUniqueArgs>(args: SelectSubset<T, DetailNotaJalanFindUniqueArgs<ExtArgs>>): Prisma__DetailNotaJalanClient<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DetailNotaJalan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DetailNotaJalanFindUniqueOrThrowArgs} args - Arguments to find a DetailNotaJalan
     * @example
     * // Get one DetailNotaJalan
     * const detailNotaJalan = await prisma.detailNotaJalan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DetailNotaJalanFindUniqueOrThrowArgs>(args: SelectSubset<T, DetailNotaJalanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DetailNotaJalanClient<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DetailNotaJalan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaJalanFindFirstArgs} args - Arguments to find a DetailNotaJalan
     * @example
     * // Get one DetailNotaJalan
     * const detailNotaJalan = await prisma.detailNotaJalan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DetailNotaJalanFindFirstArgs>(args?: SelectSubset<T, DetailNotaJalanFindFirstArgs<ExtArgs>>): Prisma__DetailNotaJalanClient<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DetailNotaJalan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaJalanFindFirstOrThrowArgs} args - Arguments to find a DetailNotaJalan
     * @example
     * // Get one DetailNotaJalan
     * const detailNotaJalan = await prisma.detailNotaJalan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DetailNotaJalanFindFirstOrThrowArgs>(args?: SelectSubset<T, DetailNotaJalanFindFirstOrThrowArgs<ExtArgs>>): Prisma__DetailNotaJalanClient<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DetailNotaJalans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaJalanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DetailNotaJalans
     * const detailNotaJalans = await prisma.detailNotaJalan.findMany()
     * 
     * // Get first 10 DetailNotaJalans
     * const detailNotaJalans = await prisma.detailNotaJalan.findMany({ take: 10 })
     * 
     * // Only select the `noRawat`
     * const detailNotaJalanWithNoRawatOnly = await prisma.detailNotaJalan.findMany({ select: { noRawat: true } })
     * 
     */
    findMany<T extends DetailNotaJalanFindManyArgs>(args?: SelectSubset<T, DetailNotaJalanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DetailNotaJalan.
     * @param {DetailNotaJalanCreateArgs} args - Arguments to create a DetailNotaJalan.
     * @example
     * // Create one DetailNotaJalan
     * const DetailNotaJalan = await prisma.detailNotaJalan.create({
     *   data: {
     *     // ... data to create a DetailNotaJalan
     *   }
     * })
     * 
     */
    create<T extends DetailNotaJalanCreateArgs>(args: SelectSubset<T, DetailNotaJalanCreateArgs<ExtArgs>>): Prisma__DetailNotaJalanClient<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DetailNotaJalans.
     * @param {DetailNotaJalanCreateManyArgs} args - Arguments to create many DetailNotaJalans.
     * @example
     * // Create many DetailNotaJalans
     * const detailNotaJalan = await prisma.detailNotaJalan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DetailNotaJalanCreateManyArgs>(args?: SelectSubset<T, DetailNotaJalanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a DetailNotaJalan.
     * @param {DetailNotaJalanDeleteArgs} args - Arguments to delete one DetailNotaJalan.
     * @example
     * // Delete one DetailNotaJalan
     * const DetailNotaJalan = await prisma.detailNotaJalan.delete({
     *   where: {
     *     // ... filter to delete one DetailNotaJalan
     *   }
     * })
     * 
     */
    delete<T extends DetailNotaJalanDeleteArgs>(args: SelectSubset<T, DetailNotaJalanDeleteArgs<ExtArgs>>): Prisma__DetailNotaJalanClient<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DetailNotaJalan.
     * @param {DetailNotaJalanUpdateArgs} args - Arguments to update one DetailNotaJalan.
     * @example
     * // Update one DetailNotaJalan
     * const detailNotaJalan = await prisma.detailNotaJalan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DetailNotaJalanUpdateArgs>(args: SelectSubset<T, DetailNotaJalanUpdateArgs<ExtArgs>>): Prisma__DetailNotaJalanClient<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DetailNotaJalans.
     * @param {DetailNotaJalanDeleteManyArgs} args - Arguments to filter DetailNotaJalans to delete.
     * @example
     * // Delete a few DetailNotaJalans
     * const { count } = await prisma.detailNotaJalan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DetailNotaJalanDeleteManyArgs>(args?: SelectSubset<T, DetailNotaJalanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DetailNotaJalans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaJalanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DetailNotaJalans
     * const detailNotaJalan = await prisma.detailNotaJalan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DetailNotaJalanUpdateManyArgs>(args: SelectSubset<T, DetailNotaJalanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one DetailNotaJalan.
     * @param {DetailNotaJalanUpsertArgs} args - Arguments to update or create a DetailNotaJalan.
     * @example
     * // Update or create a DetailNotaJalan
     * const detailNotaJalan = await prisma.detailNotaJalan.upsert({
     *   create: {
     *     // ... data to create a DetailNotaJalan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DetailNotaJalan we want to update
     *   }
     * })
     */
    upsert<T extends DetailNotaJalanUpsertArgs>(args: SelectSubset<T, DetailNotaJalanUpsertArgs<ExtArgs>>): Prisma__DetailNotaJalanClient<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DetailNotaJalans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaJalanCountArgs} args - Arguments to filter DetailNotaJalans to count.
     * @example
     * // Count the number of DetailNotaJalans
     * const count = await prisma.detailNotaJalan.count({
     *   where: {
     *     // ... the filter for the DetailNotaJalans we want to count
     *   }
     * })
    **/
    count<T extends DetailNotaJalanCountArgs>(
      args?: Subset<T, DetailNotaJalanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DetailNotaJalanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DetailNotaJalan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaJalanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DetailNotaJalanAggregateArgs>(args: Subset<T, DetailNotaJalanAggregateArgs>): Prisma.PrismaPromise<GetDetailNotaJalanAggregateType<T>>

    /**
     * Group by DetailNotaJalan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DetailNotaJalanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DetailNotaJalanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DetailNotaJalanGroupByArgs['orderBy'] }
        : { orderBy?: DetailNotaJalanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DetailNotaJalanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDetailNotaJalanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DetailNotaJalan model
   */
  readonly fields: DetailNotaJalanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DetailNotaJalan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DetailNotaJalanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    regPeriksa<T extends RegPeriksaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RegPeriksaDefaultArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DetailNotaJalan model
   */
  interface DetailNotaJalanFieldRefs {
    readonly noRawat: FieldRef<"DetailNotaJalan", 'String'>
    readonly namaBayar: FieldRef<"DetailNotaJalan", 'String'>
    readonly besarppn: FieldRef<"DetailNotaJalan", 'Float'>
    readonly besarBayar: FieldRef<"DetailNotaJalan", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * DetailNotaJalan findUnique
   */
  export type DetailNotaJalanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaJalan to fetch.
     */
    where: DetailNotaJalanWhereUniqueInput
  }

  /**
   * DetailNotaJalan findUniqueOrThrow
   */
  export type DetailNotaJalanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaJalan to fetch.
     */
    where: DetailNotaJalanWhereUniqueInput
  }

  /**
   * DetailNotaJalan findFirst
   */
  export type DetailNotaJalanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaJalan to fetch.
     */
    where?: DetailNotaJalanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DetailNotaJalans to fetch.
     */
    orderBy?: DetailNotaJalanOrderByWithRelationInput | DetailNotaJalanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DetailNotaJalans.
     */
    cursor?: DetailNotaJalanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DetailNotaJalans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DetailNotaJalans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DetailNotaJalans.
     */
    distinct?: DetailNotaJalanScalarFieldEnum | DetailNotaJalanScalarFieldEnum[]
  }

  /**
   * DetailNotaJalan findFirstOrThrow
   */
  export type DetailNotaJalanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaJalan to fetch.
     */
    where?: DetailNotaJalanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DetailNotaJalans to fetch.
     */
    orderBy?: DetailNotaJalanOrderByWithRelationInput | DetailNotaJalanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DetailNotaJalans.
     */
    cursor?: DetailNotaJalanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DetailNotaJalans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DetailNotaJalans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DetailNotaJalans.
     */
    distinct?: DetailNotaJalanScalarFieldEnum | DetailNotaJalanScalarFieldEnum[]
  }

  /**
   * DetailNotaJalan findMany
   */
  export type DetailNotaJalanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * Filter, which DetailNotaJalans to fetch.
     */
    where?: DetailNotaJalanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DetailNotaJalans to fetch.
     */
    orderBy?: DetailNotaJalanOrderByWithRelationInput | DetailNotaJalanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DetailNotaJalans.
     */
    cursor?: DetailNotaJalanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DetailNotaJalans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DetailNotaJalans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DetailNotaJalans.
     */
    distinct?: DetailNotaJalanScalarFieldEnum | DetailNotaJalanScalarFieldEnum[]
  }

  /**
   * DetailNotaJalan create
   */
  export type DetailNotaJalanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * The data needed to create a DetailNotaJalan.
     */
    data: XOR<DetailNotaJalanCreateInput, DetailNotaJalanUncheckedCreateInput>
  }

  /**
   * DetailNotaJalan createMany
   */
  export type DetailNotaJalanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DetailNotaJalans.
     */
    data: DetailNotaJalanCreateManyInput | DetailNotaJalanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DetailNotaJalan update
   */
  export type DetailNotaJalanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * The data needed to update a DetailNotaJalan.
     */
    data: XOR<DetailNotaJalanUpdateInput, DetailNotaJalanUncheckedUpdateInput>
    /**
     * Choose, which DetailNotaJalan to update.
     */
    where: DetailNotaJalanWhereUniqueInput
  }

  /**
   * DetailNotaJalan updateMany
   */
  export type DetailNotaJalanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DetailNotaJalans.
     */
    data: XOR<DetailNotaJalanUpdateManyMutationInput, DetailNotaJalanUncheckedUpdateManyInput>
    /**
     * Filter which DetailNotaJalans to update
     */
    where?: DetailNotaJalanWhereInput
    /**
     * Limit how many DetailNotaJalans to update.
     */
    limit?: number
  }

  /**
   * DetailNotaJalan upsert
   */
  export type DetailNotaJalanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * The filter to search for the DetailNotaJalan to update in case it exists.
     */
    where: DetailNotaJalanWhereUniqueInput
    /**
     * In case the DetailNotaJalan found by the `where` argument doesn't exist, create a new DetailNotaJalan with this data.
     */
    create: XOR<DetailNotaJalanCreateInput, DetailNotaJalanUncheckedCreateInput>
    /**
     * In case the DetailNotaJalan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DetailNotaJalanUpdateInput, DetailNotaJalanUncheckedUpdateInput>
  }

  /**
   * DetailNotaJalan delete
   */
  export type DetailNotaJalanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    /**
     * Filter which DetailNotaJalan to delete.
     */
    where: DetailNotaJalanWhereUniqueInput
  }

  /**
   * DetailNotaJalan deleteMany
   */
  export type DetailNotaJalanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DetailNotaJalans to delete
     */
    where?: DetailNotaJalanWhereInput
    /**
     * Limit how many DetailNotaJalans to delete.
     */
    limit?: number
  }

  /**
   * DetailNotaJalan without action
   */
  export type DetailNotaJalanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
  }


  /**
   * Model dokter
   */

  export type AggregateDokter = {
    _count: DokterCountAggregateOutputType | null
    _min: DokterMinAggregateOutputType | null
    _max: DokterMaxAggregateOutputType | null
  }

  export type DokterMinAggregateOutputType = {
    kd_dokter: string | null
    nm_dokter: string | null
    jk: $Enums.JenisKelamin | null
    tmp_lahir: string | null
    tgl_lahir: Date | null
    gol_drh: $Enums.GolonganDarah | null
    agama: string | null
    almt_tgl: string | null
    no_telp: string | null
    email: string | null
    stts_nikah: $Enums.StatusNikah | null
    kd_sps: string | null
    alumni: string | null
    no_ijn_praktek: string | null
    status: $Enums.StatusDokter | null
  }

  export type DokterMaxAggregateOutputType = {
    kd_dokter: string | null
    nm_dokter: string | null
    jk: $Enums.JenisKelamin | null
    tmp_lahir: string | null
    tgl_lahir: Date | null
    gol_drh: $Enums.GolonganDarah | null
    agama: string | null
    almt_tgl: string | null
    no_telp: string | null
    email: string | null
    stts_nikah: $Enums.StatusNikah | null
    kd_sps: string | null
    alumni: string | null
    no_ijn_praktek: string | null
    status: $Enums.StatusDokter | null
  }

  export type DokterCountAggregateOutputType = {
    kd_dokter: number
    nm_dokter: number
    jk: number
    tmp_lahir: number
    tgl_lahir: number
    gol_drh: number
    agama: number
    almt_tgl: number
    no_telp: number
    email: number
    stts_nikah: number
    kd_sps: number
    alumni: number
    no_ijn_praktek: number
    status: number
    _all: number
  }


  export type DokterMinAggregateInputType = {
    kd_dokter?: true
    nm_dokter?: true
    jk?: true
    tmp_lahir?: true
    tgl_lahir?: true
    gol_drh?: true
    agama?: true
    almt_tgl?: true
    no_telp?: true
    email?: true
    stts_nikah?: true
    kd_sps?: true
    alumni?: true
    no_ijn_praktek?: true
    status?: true
  }

  export type DokterMaxAggregateInputType = {
    kd_dokter?: true
    nm_dokter?: true
    jk?: true
    tmp_lahir?: true
    tgl_lahir?: true
    gol_drh?: true
    agama?: true
    almt_tgl?: true
    no_telp?: true
    email?: true
    stts_nikah?: true
    kd_sps?: true
    alumni?: true
    no_ijn_praktek?: true
    status?: true
  }

  export type DokterCountAggregateInputType = {
    kd_dokter?: true
    nm_dokter?: true
    jk?: true
    tmp_lahir?: true
    tgl_lahir?: true
    gol_drh?: true
    agama?: true
    almt_tgl?: true
    no_telp?: true
    email?: true
    stts_nikah?: true
    kd_sps?: true
    alumni?: true
    no_ijn_praktek?: true
    status?: true
    _all?: true
  }

  export type DokterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which dokter to aggregate.
     */
    where?: dokterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of dokters to fetch.
     */
    orderBy?: dokterOrderByWithRelationInput | dokterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: dokterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` dokters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` dokters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned dokters
    **/
    _count?: true | DokterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DokterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DokterMaxAggregateInputType
  }

  export type GetDokterAggregateType<T extends DokterAggregateArgs> = {
        [P in keyof T & keyof AggregateDokter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDokter[P]>
      : GetScalarType<T[P], AggregateDokter[P]>
  }




  export type dokterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: dokterWhereInput
    orderBy?: dokterOrderByWithAggregationInput | dokterOrderByWithAggregationInput[]
    by: DokterScalarFieldEnum[] | DokterScalarFieldEnum
    having?: dokterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DokterCountAggregateInputType | true
    _min?: DokterMinAggregateInputType
    _max?: DokterMaxAggregateInputType
  }

  export type DokterGroupByOutputType = {
    kd_dokter: string
    nm_dokter: string
    jk: $Enums.JenisKelamin
    tmp_lahir: string
    tgl_lahir: Date
    gol_drh: $Enums.GolonganDarah
    agama: string
    almt_tgl: string
    no_telp: string
    email: string
    stts_nikah: $Enums.StatusNikah
    kd_sps: string
    alumni: string
    no_ijn_praktek: string
    status: $Enums.StatusDokter
    _count: DokterCountAggregateOutputType | null
    _min: DokterMinAggregateOutputType | null
    _max: DokterMaxAggregateOutputType | null
  }

  type GetDokterGroupByPayload<T extends dokterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DokterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DokterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DokterGroupByOutputType[P]>
            : GetScalarType<T[P], DokterGroupByOutputType[P]>
        }
      >
    >


  export type dokterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    kd_dokter?: boolean
    nm_dokter?: boolean
    jk?: boolean
    tmp_lahir?: boolean
    tgl_lahir?: boolean
    gol_drh?: boolean
    agama?: boolean
    almt_tgl?: boolean
    no_telp?: boolean
    email?: boolean
    stts_nikah?: boolean
    kd_sps?: boolean
    alumni?: boolean
    no_ijn_praktek?: boolean
    status?: boolean
  }, ExtArgs["result"]["dokter"]>



  export type dokterSelectScalar = {
    kd_dokter?: boolean
    nm_dokter?: boolean
    jk?: boolean
    tmp_lahir?: boolean
    tgl_lahir?: boolean
    gol_drh?: boolean
    agama?: boolean
    almt_tgl?: boolean
    no_telp?: boolean
    email?: boolean
    stts_nikah?: boolean
    kd_sps?: boolean
    alumni?: boolean
    no_ijn_praktek?: boolean
    status?: boolean
  }

  export type dokterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"kd_dokter" | "nm_dokter" | "jk" | "tmp_lahir" | "tgl_lahir" | "gol_drh" | "agama" | "almt_tgl" | "no_telp" | "email" | "stts_nikah" | "kd_sps" | "alumni" | "no_ijn_praktek" | "status", ExtArgs["result"]["dokter"]>

  export type $dokterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "dokter"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      kd_dokter: string
      nm_dokter: string
      jk: $Enums.JenisKelamin
      tmp_lahir: string
      tgl_lahir: Date
      gol_drh: $Enums.GolonganDarah
      agama: string
      almt_tgl: string
      no_telp: string
      email: string
      stts_nikah: $Enums.StatusNikah
      kd_sps: string
      alumni: string
      no_ijn_praktek: string
      status: $Enums.StatusDokter
    }, ExtArgs["result"]["dokter"]>
    composites: {}
  }

  type dokterGetPayload<S extends boolean | null | undefined | dokterDefaultArgs> = $Result.GetResult<Prisma.$dokterPayload, S>

  type dokterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<dokterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DokterCountAggregateInputType | true
    }

  export interface dokterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['dokter'], meta: { name: 'dokter' } }
    /**
     * Find zero or one Dokter that matches the filter.
     * @param {dokterFindUniqueArgs} args - Arguments to find a Dokter
     * @example
     * // Get one Dokter
     * const dokter = await prisma.dokter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends dokterFindUniqueArgs>(args: SelectSubset<T, dokterFindUniqueArgs<ExtArgs>>): Prisma__dokterClient<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Dokter that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {dokterFindUniqueOrThrowArgs} args - Arguments to find a Dokter
     * @example
     * // Get one Dokter
     * const dokter = await prisma.dokter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends dokterFindUniqueOrThrowArgs>(args: SelectSubset<T, dokterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__dokterClient<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Dokter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {dokterFindFirstArgs} args - Arguments to find a Dokter
     * @example
     * // Get one Dokter
     * const dokter = await prisma.dokter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends dokterFindFirstArgs>(args?: SelectSubset<T, dokterFindFirstArgs<ExtArgs>>): Prisma__dokterClient<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Dokter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {dokterFindFirstOrThrowArgs} args - Arguments to find a Dokter
     * @example
     * // Get one Dokter
     * const dokter = await prisma.dokter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends dokterFindFirstOrThrowArgs>(args?: SelectSubset<T, dokterFindFirstOrThrowArgs<ExtArgs>>): Prisma__dokterClient<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Dokters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {dokterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Dokters
     * const dokters = await prisma.dokter.findMany()
     * 
     * // Get first 10 Dokters
     * const dokters = await prisma.dokter.findMany({ take: 10 })
     * 
     * // Only select the `kd_dokter`
     * const dokterWithKd_dokterOnly = await prisma.dokter.findMany({ select: { kd_dokter: true } })
     * 
     */
    findMany<T extends dokterFindManyArgs>(args?: SelectSubset<T, dokterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Dokter.
     * @param {dokterCreateArgs} args - Arguments to create a Dokter.
     * @example
     * // Create one Dokter
     * const Dokter = await prisma.dokter.create({
     *   data: {
     *     // ... data to create a Dokter
     *   }
     * })
     * 
     */
    create<T extends dokterCreateArgs>(args: SelectSubset<T, dokterCreateArgs<ExtArgs>>): Prisma__dokterClient<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Dokters.
     * @param {dokterCreateManyArgs} args - Arguments to create many Dokters.
     * @example
     * // Create many Dokters
     * const dokter = await prisma.dokter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends dokterCreateManyArgs>(args?: SelectSubset<T, dokterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Dokter.
     * @param {dokterDeleteArgs} args - Arguments to delete one Dokter.
     * @example
     * // Delete one Dokter
     * const Dokter = await prisma.dokter.delete({
     *   where: {
     *     // ... filter to delete one Dokter
     *   }
     * })
     * 
     */
    delete<T extends dokterDeleteArgs>(args: SelectSubset<T, dokterDeleteArgs<ExtArgs>>): Prisma__dokterClient<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Dokter.
     * @param {dokterUpdateArgs} args - Arguments to update one Dokter.
     * @example
     * // Update one Dokter
     * const dokter = await prisma.dokter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends dokterUpdateArgs>(args: SelectSubset<T, dokterUpdateArgs<ExtArgs>>): Prisma__dokterClient<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Dokters.
     * @param {dokterDeleteManyArgs} args - Arguments to filter Dokters to delete.
     * @example
     * // Delete a few Dokters
     * const { count } = await prisma.dokter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends dokterDeleteManyArgs>(args?: SelectSubset<T, dokterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Dokters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {dokterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Dokters
     * const dokter = await prisma.dokter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends dokterUpdateManyArgs>(args: SelectSubset<T, dokterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Dokter.
     * @param {dokterUpsertArgs} args - Arguments to update or create a Dokter.
     * @example
     * // Update or create a Dokter
     * const dokter = await prisma.dokter.upsert({
     *   create: {
     *     // ... data to create a Dokter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Dokter we want to update
     *   }
     * })
     */
    upsert<T extends dokterUpsertArgs>(args: SelectSubset<T, dokterUpsertArgs<ExtArgs>>): Prisma__dokterClient<$Result.GetResult<Prisma.$dokterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Dokters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {dokterCountArgs} args - Arguments to filter Dokters to count.
     * @example
     * // Count the number of Dokters
     * const count = await prisma.dokter.count({
     *   where: {
     *     // ... the filter for the Dokters we want to count
     *   }
     * })
    **/
    count<T extends dokterCountArgs>(
      args?: Subset<T, dokterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DokterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Dokter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DokterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DokterAggregateArgs>(args: Subset<T, DokterAggregateArgs>): Prisma.PrismaPromise<GetDokterAggregateType<T>>

    /**
     * Group by Dokter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {dokterGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends dokterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: dokterGroupByArgs['orderBy'] }
        : { orderBy?: dokterGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, dokterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDokterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the dokter model
   */
  readonly fields: dokterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for dokter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__dokterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the dokter model
   */
  interface dokterFieldRefs {
    readonly kd_dokter: FieldRef<"dokter", 'String'>
    readonly nm_dokter: FieldRef<"dokter", 'String'>
    readonly jk: FieldRef<"dokter", 'JenisKelamin'>
    readonly tmp_lahir: FieldRef<"dokter", 'String'>
    readonly tgl_lahir: FieldRef<"dokter", 'DateTime'>
    readonly gol_drh: FieldRef<"dokter", 'GolonganDarah'>
    readonly agama: FieldRef<"dokter", 'String'>
    readonly almt_tgl: FieldRef<"dokter", 'String'>
    readonly no_telp: FieldRef<"dokter", 'String'>
    readonly email: FieldRef<"dokter", 'String'>
    readonly stts_nikah: FieldRef<"dokter", 'StatusNikah'>
    readonly kd_sps: FieldRef<"dokter", 'String'>
    readonly alumni: FieldRef<"dokter", 'String'>
    readonly no_ijn_praktek: FieldRef<"dokter", 'String'>
    readonly status: FieldRef<"dokter", 'StatusDokter'>
  }
    

  // Custom InputTypes
  /**
   * dokter findUnique
   */
  export type dokterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * Filter, which dokter to fetch.
     */
    where: dokterWhereUniqueInput
  }

  /**
   * dokter findUniqueOrThrow
   */
  export type dokterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * Filter, which dokter to fetch.
     */
    where: dokterWhereUniqueInput
  }

  /**
   * dokter findFirst
   */
  export type dokterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * Filter, which dokter to fetch.
     */
    where?: dokterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of dokters to fetch.
     */
    orderBy?: dokterOrderByWithRelationInput | dokterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for dokters.
     */
    cursor?: dokterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` dokters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` dokters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of dokters.
     */
    distinct?: DokterScalarFieldEnum | DokterScalarFieldEnum[]
  }

  /**
   * dokter findFirstOrThrow
   */
  export type dokterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * Filter, which dokter to fetch.
     */
    where?: dokterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of dokters to fetch.
     */
    orderBy?: dokterOrderByWithRelationInput | dokterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for dokters.
     */
    cursor?: dokterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` dokters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` dokters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of dokters.
     */
    distinct?: DokterScalarFieldEnum | DokterScalarFieldEnum[]
  }

  /**
   * dokter findMany
   */
  export type dokterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * Filter, which dokters to fetch.
     */
    where?: dokterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of dokters to fetch.
     */
    orderBy?: dokterOrderByWithRelationInput | dokterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing dokters.
     */
    cursor?: dokterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` dokters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` dokters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of dokters.
     */
    distinct?: DokterScalarFieldEnum | DokterScalarFieldEnum[]
  }

  /**
   * dokter create
   */
  export type dokterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * The data needed to create a dokter.
     */
    data: XOR<dokterCreateInput, dokterUncheckedCreateInput>
  }

  /**
   * dokter createMany
   */
  export type dokterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many dokters.
     */
    data: dokterCreateManyInput | dokterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * dokter update
   */
  export type dokterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * The data needed to update a dokter.
     */
    data: XOR<dokterUpdateInput, dokterUncheckedUpdateInput>
    /**
     * Choose, which dokter to update.
     */
    where: dokterWhereUniqueInput
  }

  /**
   * dokter updateMany
   */
  export type dokterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update dokters.
     */
    data: XOR<dokterUpdateManyMutationInput, dokterUncheckedUpdateManyInput>
    /**
     * Filter which dokters to update
     */
    where?: dokterWhereInput
    /**
     * Limit how many dokters to update.
     */
    limit?: number
  }

  /**
   * dokter upsert
   */
  export type dokterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * The filter to search for the dokter to update in case it exists.
     */
    where: dokterWhereUniqueInput
    /**
     * In case the dokter found by the `where` argument doesn't exist, create a new dokter with this data.
     */
    create: XOR<dokterCreateInput, dokterUncheckedCreateInput>
    /**
     * In case the dokter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<dokterUpdateInput, dokterUncheckedUpdateInput>
  }

  /**
   * dokter delete
   */
  export type dokterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
    /**
     * Filter which dokter to delete.
     */
    where: dokterWhereUniqueInput
  }

  /**
   * dokter deleteMany
   */
  export type dokterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which dokters to delete
     */
    where?: dokterWhereInput
    /**
     * Limit how many dokters to delete.
     */
    limit?: number
  }

  /**
   * dokter without action
   */
  export type dokterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the dokter
     */
    select?: dokterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the dokter
     */
    omit?: dokterOmit<ExtArgs> | null
  }


  /**
   * Model Kamar
   */

  export type AggregateKamar = {
    _count: KamarCountAggregateOutputType | null
    _avg: KamarAvgAggregateOutputType | null
    _sum: KamarSumAggregateOutputType | null
    _min: KamarMinAggregateOutputType | null
    _max: KamarMaxAggregateOutputType | null
  }

  export type KamarAvgAggregateOutputType = {
    tarifKamar: number | null
  }

  export type KamarSumAggregateOutputType = {
    tarifKamar: number | null
  }

  export type KamarMinAggregateOutputType = {
    kdKamar: string | null
    kdBangsal: string | null
    tarifKamar: number | null
    status: $Enums.StatusKamar | null
    kelas: $Enums.KelasKamar | null
    statusData: $Enums.StatusData | null
  }

  export type KamarMaxAggregateOutputType = {
    kdKamar: string | null
    kdBangsal: string | null
    tarifKamar: number | null
    status: $Enums.StatusKamar | null
    kelas: $Enums.KelasKamar | null
    statusData: $Enums.StatusData | null
  }

  export type KamarCountAggregateOutputType = {
    kdKamar: number
    kdBangsal: number
    tarifKamar: number
    status: number
    kelas: number
    statusData: number
    _all: number
  }


  export type KamarAvgAggregateInputType = {
    tarifKamar?: true
  }

  export type KamarSumAggregateInputType = {
    tarifKamar?: true
  }

  export type KamarMinAggregateInputType = {
    kdKamar?: true
    kdBangsal?: true
    tarifKamar?: true
    status?: true
    kelas?: true
    statusData?: true
  }

  export type KamarMaxAggregateInputType = {
    kdKamar?: true
    kdBangsal?: true
    tarifKamar?: true
    status?: true
    kelas?: true
    statusData?: true
  }

  export type KamarCountAggregateInputType = {
    kdKamar?: true
    kdBangsal?: true
    tarifKamar?: true
    status?: true
    kelas?: true
    statusData?: true
    _all?: true
  }

  export type KamarAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Kamar to aggregate.
     */
    where?: KamarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kamars to fetch.
     */
    orderBy?: KamarOrderByWithRelationInput | KamarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KamarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kamars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kamars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Kamars
    **/
    _count?: true | KamarCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KamarAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KamarSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KamarMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KamarMaxAggregateInputType
  }

  export type GetKamarAggregateType<T extends KamarAggregateArgs> = {
        [P in keyof T & keyof AggregateKamar]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKamar[P]>
      : GetScalarType<T[P], AggregateKamar[P]>
  }




  export type KamarGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KamarWhereInput
    orderBy?: KamarOrderByWithAggregationInput | KamarOrderByWithAggregationInput[]
    by: KamarScalarFieldEnum[] | KamarScalarFieldEnum
    having?: KamarScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KamarCountAggregateInputType | true
    _avg?: KamarAvgAggregateInputType
    _sum?: KamarSumAggregateInputType
    _min?: KamarMinAggregateInputType
    _max?: KamarMaxAggregateInputType
  }

  export type KamarGroupByOutputType = {
    kdKamar: string
    kdBangsal: string
    tarifKamar: number
    status: $Enums.StatusKamar
    kelas: $Enums.KelasKamar
    statusData: $Enums.StatusData
    _count: KamarCountAggregateOutputType | null
    _avg: KamarAvgAggregateOutputType | null
    _sum: KamarSumAggregateOutputType | null
    _min: KamarMinAggregateOutputType | null
    _max: KamarMaxAggregateOutputType | null
  }

  type GetKamarGroupByPayload<T extends KamarGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KamarGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KamarGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KamarGroupByOutputType[P]>
            : GetScalarType<T[P], KamarGroupByOutputType[P]>
        }
      >
    >


  export type KamarSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    kdKamar?: boolean
    kdBangsal?: boolean
    tarifKamar?: boolean
    status?: boolean
    kelas?: boolean
    statusData?: boolean
  }, ExtArgs["result"]["kamar"]>



  export type KamarSelectScalar = {
    kdKamar?: boolean
    kdBangsal?: boolean
    tarifKamar?: boolean
    status?: boolean
    kelas?: boolean
    statusData?: boolean
  }

  export type KamarOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"kdKamar" | "kdBangsal" | "tarifKamar" | "status" | "kelas" | "statusData", ExtArgs["result"]["kamar"]>

  export type $KamarPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Kamar"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      kdKamar: string
      kdBangsal: string
      tarifKamar: number
      status: $Enums.StatusKamar
      kelas: $Enums.KelasKamar
      statusData: $Enums.StatusData
    }, ExtArgs["result"]["kamar"]>
    composites: {}
  }

  type KamarGetPayload<S extends boolean | null | undefined | KamarDefaultArgs> = $Result.GetResult<Prisma.$KamarPayload, S>

  type KamarCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KamarFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KamarCountAggregateInputType | true
    }

  export interface KamarDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Kamar'], meta: { name: 'Kamar' } }
    /**
     * Find zero or one Kamar that matches the filter.
     * @param {KamarFindUniqueArgs} args - Arguments to find a Kamar
     * @example
     * // Get one Kamar
     * const kamar = await prisma.kamar.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KamarFindUniqueArgs>(args: SelectSubset<T, KamarFindUniqueArgs<ExtArgs>>): Prisma__KamarClient<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Kamar that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KamarFindUniqueOrThrowArgs} args - Arguments to find a Kamar
     * @example
     * // Get one Kamar
     * const kamar = await prisma.kamar.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KamarFindUniqueOrThrowArgs>(args: SelectSubset<T, KamarFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KamarClient<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Kamar that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KamarFindFirstArgs} args - Arguments to find a Kamar
     * @example
     * // Get one Kamar
     * const kamar = await prisma.kamar.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KamarFindFirstArgs>(args?: SelectSubset<T, KamarFindFirstArgs<ExtArgs>>): Prisma__KamarClient<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Kamar that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KamarFindFirstOrThrowArgs} args - Arguments to find a Kamar
     * @example
     * // Get one Kamar
     * const kamar = await prisma.kamar.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KamarFindFirstOrThrowArgs>(args?: SelectSubset<T, KamarFindFirstOrThrowArgs<ExtArgs>>): Prisma__KamarClient<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Kamars that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KamarFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Kamars
     * const kamars = await prisma.kamar.findMany()
     * 
     * // Get first 10 Kamars
     * const kamars = await prisma.kamar.findMany({ take: 10 })
     * 
     * // Only select the `kdKamar`
     * const kamarWithKdKamarOnly = await prisma.kamar.findMany({ select: { kdKamar: true } })
     * 
     */
    findMany<T extends KamarFindManyArgs>(args?: SelectSubset<T, KamarFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Kamar.
     * @param {KamarCreateArgs} args - Arguments to create a Kamar.
     * @example
     * // Create one Kamar
     * const Kamar = await prisma.kamar.create({
     *   data: {
     *     // ... data to create a Kamar
     *   }
     * })
     * 
     */
    create<T extends KamarCreateArgs>(args: SelectSubset<T, KamarCreateArgs<ExtArgs>>): Prisma__KamarClient<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Kamars.
     * @param {KamarCreateManyArgs} args - Arguments to create many Kamars.
     * @example
     * // Create many Kamars
     * const kamar = await prisma.kamar.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KamarCreateManyArgs>(args?: SelectSubset<T, KamarCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Kamar.
     * @param {KamarDeleteArgs} args - Arguments to delete one Kamar.
     * @example
     * // Delete one Kamar
     * const Kamar = await prisma.kamar.delete({
     *   where: {
     *     // ... filter to delete one Kamar
     *   }
     * })
     * 
     */
    delete<T extends KamarDeleteArgs>(args: SelectSubset<T, KamarDeleteArgs<ExtArgs>>): Prisma__KamarClient<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Kamar.
     * @param {KamarUpdateArgs} args - Arguments to update one Kamar.
     * @example
     * // Update one Kamar
     * const kamar = await prisma.kamar.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KamarUpdateArgs>(args: SelectSubset<T, KamarUpdateArgs<ExtArgs>>): Prisma__KamarClient<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Kamars.
     * @param {KamarDeleteManyArgs} args - Arguments to filter Kamars to delete.
     * @example
     * // Delete a few Kamars
     * const { count } = await prisma.kamar.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KamarDeleteManyArgs>(args?: SelectSubset<T, KamarDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Kamars.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KamarUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Kamars
     * const kamar = await prisma.kamar.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KamarUpdateManyArgs>(args: SelectSubset<T, KamarUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Kamar.
     * @param {KamarUpsertArgs} args - Arguments to update or create a Kamar.
     * @example
     * // Update or create a Kamar
     * const kamar = await prisma.kamar.upsert({
     *   create: {
     *     // ... data to create a Kamar
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Kamar we want to update
     *   }
     * })
     */
    upsert<T extends KamarUpsertArgs>(args: SelectSubset<T, KamarUpsertArgs<ExtArgs>>): Prisma__KamarClient<$Result.GetResult<Prisma.$KamarPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Kamars.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KamarCountArgs} args - Arguments to filter Kamars to count.
     * @example
     * // Count the number of Kamars
     * const count = await prisma.kamar.count({
     *   where: {
     *     // ... the filter for the Kamars we want to count
     *   }
     * })
    **/
    count<T extends KamarCountArgs>(
      args?: Subset<T, KamarCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KamarCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Kamar.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KamarAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends KamarAggregateArgs>(args: Subset<T, KamarAggregateArgs>): Prisma.PrismaPromise<GetKamarAggregateType<T>>

    /**
     * Group by Kamar.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KamarGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends KamarGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KamarGroupByArgs['orderBy'] }
        : { orderBy?: KamarGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, KamarGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKamarGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Kamar model
   */
  readonly fields: KamarFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Kamar.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KamarClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Kamar model
   */
  interface KamarFieldRefs {
    readonly kdKamar: FieldRef<"Kamar", 'String'>
    readonly kdBangsal: FieldRef<"Kamar", 'String'>
    readonly tarifKamar: FieldRef<"Kamar", 'Float'>
    readonly status: FieldRef<"Kamar", 'StatusKamar'>
    readonly kelas: FieldRef<"Kamar", 'KelasKamar'>
    readonly statusData: FieldRef<"Kamar", 'StatusData'>
  }
    

  // Custom InputTypes
  /**
   * Kamar findUnique
   */
  export type KamarFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * Filter, which Kamar to fetch.
     */
    where: KamarWhereUniqueInput
  }

  /**
   * Kamar findUniqueOrThrow
   */
  export type KamarFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * Filter, which Kamar to fetch.
     */
    where: KamarWhereUniqueInput
  }

  /**
   * Kamar findFirst
   */
  export type KamarFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * Filter, which Kamar to fetch.
     */
    where?: KamarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kamars to fetch.
     */
    orderBy?: KamarOrderByWithRelationInput | KamarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Kamars.
     */
    cursor?: KamarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kamars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kamars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kamars.
     */
    distinct?: KamarScalarFieldEnum | KamarScalarFieldEnum[]
  }

  /**
   * Kamar findFirstOrThrow
   */
  export type KamarFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * Filter, which Kamar to fetch.
     */
    where?: KamarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kamars to fetch.
     */
    orderBy?: KamarOrderByWithRelationInput | KamarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Kamars.
     */
    cursor?: KamarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kamars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kamars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kamars.
     */
    distinct?: KamarScalarFieldEnum | KamarScalarFieldEnum[]
  }

  /**
   * Kamar findMany
   */
  export type KamarFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * Filter, which Kamars to fetch.
     */
    where?: KamarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kamars to fetch.
     */
    orderBy?: KamarOrderByWithRelationInput | KamarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Kamars.
     */
    cursor?: KamarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kamars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kamars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kamars.
     */
    distinct?: KamarScalarFieldEnum | KamarScalarFieldEnum[]
  }

  /**
   * Kamar create
   */
  export type KamarCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * The data needed to create a Kamar.
     */
    data: XOR<KamarCreateInput, KamarUncheckedCreateInput>
  }

  /**
   * Kamar createMany
   */
  export type KamarCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Kamars.
     */
    data: KamarCreateManyInput | KamarCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Kamar update
   */
  export type KamarUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * The data needed to update a Kamar.
     */
    data: XOR<KamarUpdateInput, KamarUncheckedUpdateInput>
    /**
     * Choose, which Kamar to update.
     */
    where: KamarWhereUniqueInput
  }

  /**
   * Kamar updateMany
   */
  export type KamarUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Kamars.
     */
    data: XOR<KamarUpdateManyMutationInput, KamarUncheckedUpdateManyInput>
    /**
     * Filter which Kamars to update
     */
    where?: KamarWhereInput
    /**
     * Limit how many Kamars to update.
     */
    limit?: number
  }

  /**
   * Kamar upsert
   */
  export type KamarUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * The filter to search for the Kamar to update in case it exists.
     */
    where: KamarWhereUniqueInput
    /**
     * In case the Kamar found by the `where` argument doesn't exist, create a new Kamar with this data.
     */
    create: XOR<KamarCreateInput, KamarUncheckedCreateInput>
    /**
     * In case the Kamar was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KamarUpdateInput, KamarUncheckedUpdateInput>
  }

  /**
   * Kamar delete
   */
  export type KamarDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
    /**
     * Filter which Kamar to delete.
     */
    where: KamarWhereUniqueInput
  }

  /**
   * Kamar deleteMany
   */
  export type KamarDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Kamars to delete
     */
    where?: KamarWhereInput
    /**
     * Limit how many Kamars to delete.
     */
    limit?: number
  }

  /**
   * Kamar without action
   */
  export type KamarDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kamar
     */
    select?: KamarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kamar
     */
    omit?: KamarOmit<ExtArgs> | null
  }


  /**
   * Model Operasi
   */

  export type AggregateOperasi = {
    _count: OperasiCountAggregateOutputType | null
    _avg: OperasiAvgAggregateOutputType | null
    _sum: OperasiSumAggregateOutputType | null
    _min: OperasiMinAggregateOutputType | null
    _max: OperasiMaxAggregateOutputType | null
  }

  export type OperasiAvgAggregateOutputType = {
    biayaoperator1: number | null
    biayaoperator2: number | null
    biayaoperator3: number | null
    biayaasisten_operator1: number | null
    biayaasisten_operator2: number | null
    biayaasisten_operator3: number | null
    biayainstrumen: number | null
    biayadokter_anak: number | null
    biayaperawaat_resusitas: number | null
    biayadokter_anestesi: number | null
    biayaasisten_anestesi: number | null
    biayaasisten_anestesi2: number | null
    biayabidan: number | null
    biayabidan2: number | null
    biayabidan3: number | null
    biayaperawat_luar: number | null
    biayaalat: number | null
    biayasewaok: number | null
    akomodasi: number | null
    bagian_rs: number | null
    biaya_omloop: number | null
    biaya_omloop2: number | null
    biaya_omloop3: number | null
    biaya_omloop4: number | null
    biaya_omloop5: number | null
    biayasarpras: number | null
    biaya_dokter_pjanak: number | null
    biaya_dokter_umum: number | null
  }

  export type OperasiSumAggregateOutputType = {
    biayaoperator1: number | null
    biayaoperator2: number | null
    biayaoperator3: number | null
    biayaasisten_operator1: number | null
    biayaasisten_operator2: number | null
    biayaasisten_operator3: number | null
    biayainstrumen: number | null
    biayadokter_anak: number | null
    biayaperawaat_resusitas: number | null
    biayadokter_anestesi: number | null
    biayaasisten_anestesi: number | null
    biayaasisten_anestesi2: number | null
    biayabidan: number | null
    biayabidan2: number | null
    biayabidan3: number | null
    biayaperawat_luar: number | null
    biayaalat: number | null
    biayasewaok: number | null
    akomodasi: number | null
    bagian_rs: number | null
    biaya_omloop: number | null
    biaya_omloop2: number | null
    biaya_omloop3: number | null
    biaya_omloop4: number | null
    biaya_omloop5: number | null
    biayasarpras: number | null
    biaya_dokter_pjanak: number | null
    biaya_dokter_umum: number | null
  }

  export type OperasiMinAggregateOutputType = {
    no_rawat: string | null
    tgl_operasi: Date | null
    jenis_anasthesi: string | null
    kategori: string | null
    operator1: string | null
    operator2: string | null
    operator3: string | null
    asisten_operator1: string | null
    asisten_operator2: string | null
    asisten_operator3: string | null
    instrumen: string | null
    dokter_anak: string | null
    perawaat_resusitas: string | null
    dokter_anestesi: string | null
    asisten_anestesi: string | null
    asisten_anestesi2: string | null
    bidan: string | null
    bidan2: string | null
    bidan3: string | null
    perawat_luar: string | null
    omloop: string | null
    omloop2: string | null
    omloop3: string | null
    omloop4: string | null
    omloop5: string | null
    dokter_pjanak: string | null
    dokter_umum: string | null
    kode_paket: string | null
    biayaoperator1: number | null
    biayaoperator2: number | null
    biayaoperator3: number | null
    biayaasisten_operator1: number | null
    biayaasisten_operator2: number | null
    biayaasisten_operator3: number | null
    biayainstrumen: number | null
    biayadokter_anak: number | null
    biayaperawaat_resusitas: number | null
    biayadokter_anestesi: number | null
    biayaasisten_anestesi: number | null
    biayaasisten_anestesi2: number | null
    biayabidan: number | null
    biayabidan2: number | null
    biayabidan3: number | null
    biayaperawat_luar: number | null
    biayaalat: number | null
    biayasewaok: number | null
    akomodasi: number | null
    bagian_rs: number | null
    biaya_omloop: number | null
    biaya_omloop2: number | null
    biaya_omloop3: number | null
    biaya_omloop4: number | null
    biaya_omloop5: number | null
    biayasarpras: number | null
    biaya_dokter_pjanak: number | null
    biaya_dokter_umum: number | null
    status: string | null
  }

  export type OperasiMaxAggregateOutputType = {
    no_rawat: string | null
    tgl_operasi: Date | null
    jenis_anasthesi: string | null
    kategori: string | null
    operator1: string | null
    operator2: string | null
    operator3: string | null
    asisten_operator1: string | null
    asisten_operator2: string | null
    asisten_operator3: string | null
    instrumen: string | null
    dokter_anak: string | null
    perawaat_resusitas: string | null
    dokter_anestesi: string | null
    asisten_anestesi: string | null
    asisten_anestesi2: string | null
    bidan: string | null
    bidan2: string | null
    bidan3: string | null
    perawat_luar: string | null
    omloop: string | null
    omloop2: string | null
    omloop3: string | null
    omloop4: string | null
    omloop5: string | null
    dokter_pjanak: string | null
    dokter_umum: string | null
    kode_paket: string | null
    biayaoperator1: number | null
    biayaoperator2: number | null
    biayaoperator3: number | null
    biayaasisten_operator1: number | null
    biayaasisten_operator2: number | null
    biayaasisten_operator3: number | null
    biayainstrumen: number | null
    biayadokter_anak: number | null
    biayaperawaat_resusitas: number | null
    biayadokter_anestesi: number | null
    biayaasisten_anestesi: number | null
    biayaasisten_anestesi2: number | null
    biayabidan: number | null
    biayabidan2: number | null
    biayabidan3: number | null
    biayaperawat_luar: number | null
    biayaalat: number | null
    biayasewaok: number | null
    akomodasi: number | null
    bagian_rs: number | null
    biaya_omloop: number | null
    biaya_omloop2: number | null
    biaya_omloop3: number | null
    biaya_omloop4: number | null
    biaya_omloop5: number | null
    biayasarpras: number | null
    biaya_dokter_pjanak: number | null
    biaya_dokter_umum: number | null
    status: string | null
  }

  export type OperasiCountAggregateOutputType = {
    no_rawat: number
    tgl_operasi: number
    jenis_anasthesi: number
    kategori: number
    operator1: number
    operator2: number
    operator3: number
    asisten_operator1: number
    asisten_operator2: number
    asisten_operator3: number
    instrumen: number
    dokter_anak: number
    perawaat_resusitas: number
    dokter_anestesi: number
    asisten_anestesi: number
    asisten_anestesi2: number
    bidan: number
    bidan2: number
    bidan3: number
    perawat_luar: number
    omloop: number
    omloop2: number
    omloop3: number
    omloop4: number
    omloop5: number
    dokter_pjanak: number
    dokter_umum: number
    kode_paket: number
    biayaoperator1: number
    biayaoperator2: number
    biayaoperator3: number
    biayaasisten_operator1: number
    biayaasisten_operator2: number
    biayaasisten_operator3: number
    biayainstrumen: number
    biayadokter_anak: number
    biayaperawaat_resusitas: number
    biayadokter_anestesi: number
    biayaasisten_anestesi: number
    biayaasisten_anestesi2: number
    biayabidan: number
    biayabidan2: number
    biayabidan3: number
    biayaperawat_luar: number
    biayaalat: number
    biayasewaok: number
    akomodasi: number
    bagian_rs: number
    biaya_omloop: number
    biaya_omloop2: number
    biaya_omloop3: number
    biaya_omloop4: number
    biaya_omloop5: number
    biayasarpras: number
    biaya_dokter_pjanak: number
    biaya_dokter_umum: number
    status: number
    _all: number
  }


  export type OperasiAvgAggregateInputType = {
    biayaoperator1?: true
    biayaoperator2?: true
    biayaoperator3?: true
    biayaasisten_operator1?: true
    biayaasisten_operator2?: true
    biayaasisten_operator3?: true
    biayainstrumen?: true
    biayadokter_anak?: true
    biayaperawaat_resusitas?: true
    biayadokter_anestesi?: true
    biayaasisten_anestesi?: true
    biayaasisten_anestesi2?: true
    biayabidan?: true
    biayabidan2?: true
    biayabidan3?: true
    biayaperawat_luar?: true
    biayaalat?: true
    biayasewaok?: true
    akomodasi?: true
    bagian_rs?: true
    biaya_omloop?: true
    biaya_omloop2?: true
    biaya_omloop3?: true
    biaya_omloop4?: true
    biaya_omloop5?: true
    biayasarpras?: true
    biaya_dokter_pjanak?: true
    biaya_dokter_umum?: true
  }

  export type OperasiSumAggregateInputType = {
    biayaoperator1?: true
    biayaoperator2?: true
    biayaoperator3?: true
    biayaasisten_operator1?: true
    biayaasisten_operator2?: true
    biayaasisten_operator3?: true
    biayainstrumen?: true
    biayadokter_anak?: true
    biayaperawaat_resusitas?: true
    biayadokter_anestesi?: true
    biayaasisten_anestesi?: true
    biayaasisten_anestesi2?: true
    biayabidan?: true
    biayabidan2?: true
    biayabidan3?: true
    biayaperawat_luar?: true
    biayaalat?: true
    biayasewaok?: true
    akomodasi?: true
    bagian_rs?: true
    biaya_omloop?: true
    biaya_omloop2?: true
    biaya_omloop3?: true
    biaya_omloop4?: true
    biaya_omloop5?: true
    biayasarpras?: true
    biaya_dokter_pjanak?: true
    biaya_dokter_umum?: true
  }

  export type OperasiMinAggregateInputType = {
    no_rawat?: true
    tgl_operasi?: true
    jenis_anasthesi?: true
    kategori?: true
    operator1?: true
    operator2?: true
    operator3?: true
    asisten_operator1?: true
    asisten_operator2?: true
    asisten_operator3?: true
    instrumen?: true
    dokter_anak?: true
    perawaat_resusitas?: true
    dokter_anestesi?: true
    asisten_anestesi?: true
    asisten_anestesi2?: true
    bidan?: true
    bidan2?: true
    bidan3?: true
    perawat_luar?: true
    omloop?: true
    omloop2?: true
    omloop3?: true
    omloop4?: true
    omloop5?: true
    dokter_pjanak?: true
    dokter_umum?: true
    kode_paket?: true
    biayaoperator1?: true
    biayaoperator2?: true
    biayaoperator3?: true
    biayaasisten_operator1?: true
    biayaasisten_operator2?: true
    biayaasisten_operator3?: true
    biayainstrumen?: true
    biayadokter_anak?: true
    biayaperawaat_resusitas?: true
    biayadokter_anestesi?: true
    biayaasisten_anestesi?: true
    biayaasisten_anestesi2?: true
    biayabidan?: true
    biayabidan2?: true
    biayabidan3?: true
    biayaperawat_luar?: true
    biayaalat?: true
    biayasewaok?: true
    akomodasi?: true
    bagian_rs?: true
    biaya_omloop?: true
    biaya_omloop2?: true
    biaya_omloop3?: true
    biaya_omloop4?: true
    biaya_omloop5?: true
    biayasarpras?: true
    biaya_dokter_pjanak?: true
    biaya_dokter_umum?: true
    status?: true
  }

  export type OperasiMaxAggregateInputType = {
    no_rawat?: true
    tgl_operasi?: true
    jenis_anasthesi?: true
    kategori?: true
    operator1?: true
    operator2?: true
    operator3?: true
    asisten_operator1?: true
    asisten_operator2?: true
    asisten_operator3?: true
    instrumen?: true
    dokter_anak?: true
    perawaat_resusitas?: true
    dokter_anestesi?: true
    asisten_anestesi?: true
    asisten_anestesi2?: true
    bidan?: true
    bidan2?: true
    bidan3?: true
    perawat_luar?: true
    omloop?: true
    omloop2?: true
    omloop3?: true
    omloop4?: true
    omloop5?: true
    dokter_pjanak?: true
    dokter_umum?: true
    kode_paket?: true
    biayaoperator1?: true
    biayaoperator2?: true
    biayaoperator3?: true
    biayaasisten_operator1?: true
    biayaasisten_operator2?: true
    biayaasisten_operator3?: true
    biayainstrumen?: true
    biayadokter_anak?: true
    biayaperawaat_resusitas?: true
    biayadokter_anestesi?: true
    biayaasisten_anestesi?: true
    biayaasisten_anestesi2?: true
    biayabidan?: true
    biayabidan2?: true
    biayabidan3?: true
    biayaperawat_luar?: true
    biayaalat?: true
    biayasewaok?: true
    akomodasi?: true
    bagian_rs?: true
    biaya_omloop?: true
    biaya_omloop2?: true
    biaya_omloop3?: true
    biaya_omloop4?: true
    biaya_omloop5?: true
    biayasarpras?: true
    biaya_dokter_pjanak?: true
    biaya_dokter_umum?: true
    status?: true
  }

  export type OperasiCountAggregateInputType = {
    no_rawat?: true
    tgl_operasi?: true
    jenis_anasthesi?: true
    kategori?: true
    operator1?: true
    operator2?: true
    operator3?: true
    asisten_operator1?: true
    asisten_operator2?: true
    asisten_operator3?: true
    instrumen?: true
    dokter_anak?: true
    perawaat_resusitas?: true
    dokter_anestesi?: true
    asisten_anestesi?: true
    asisten_anestesi2?: true
    bidan?: true
    bidan2?: true
    bidan3?: true
    perawat_luar?: true
    omloop?: true
    omloop2?: true
    omloop3?: true
    omloop4?: true
    omloop5?: true
    dokter_pjanak?: true
    dokter_umum?: true
    kode_paket?: true
    biayaoperator1?: true
    biayaoperator2?: true
    biayaoperator3?: true
    biayaasisten_operator1?: true
    biayaasisten_operator2?: true
    biayaasisten_operator3?: true
    biayainstrumen?: true
    biayadokter_anak?: true
    biayaperawaat_resusitas?: true
    biayadokter_anestesi?: true
    biayaasisten_anestesi?: true
    biayaasisten_anestesi2?: true
    biayabidan?: true
    biayabidan2?: true
    biayabidan3?: true
    biayaperawat_luar?: true
    biayaalat?: true
    biayasewaok?: true
    akomodasi?: true
    bagian_rs?: true
    biaya_omloop?: true
    biaya_omloop2?: true
    biaya_omloop3?: true
    biaya_omloop4?: true
    biaya_omloop5?: true
    biayasarpras?: true
    biaya_dokter_pjanak?: true
    biaya_dokter_umum?: true
    status?: true
    _all?: true
  }

  export type OperasiAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Operasi to aggregate.
     */
    where?: OperasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Operasis to fetch.
     */
    orderBy?: OperasiOrderByWithRelationInput | OperasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OperasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Operasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Operasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Operasis
    **/
    _count?: true | OperasiCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OperasiAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OperasiSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OperasiMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OperasiMaxAggregateInputType
  }

  export type GetOperasiAggregateType<T extends OperasiAggregateArgs> = {
        [P in keyof T & keyof AggregateOperasi]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOperasi[P]>
      : GetScalarType<T[P], AggregateOperasi[P]>
  }




  export type OperasiGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OperasiWhereInput
    orderBy?: OperasiOrderByWithAggregationInput | OperasiOrderByWithAggregationInput[]
    by: OperasiScalarFieldEnum[] | OperasiScalarFieldEnum
    having?: OperasiScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OperasiCountAggregateInputType | true
    _avg?: OperasiAvgAggregateInputType
    _sum?: OperasiSumAggregateInputType
    _min?: OperasiMinAggregateInputType
    _max?: OperasiMaxAggregateInputType
  }

  export type OperasiGroupByOutputType = {
    no_rawat: string
    tgl_operasi: Date
    jenis_anasthesi: string | null
    kategori: string | null
    operator1: string
    operator2: string | null
    operator3: string | null
    asisten_operator1: string | null
    asisten_operator2: string | null
    asisten_operator3: string | null
    instrumen: string | null
    dokter_anak: string | null
    perawaat_resusitas: string | null
    dokter_anestesi: string | null
    asisten_anestesi: string | null
    asisten_anestesi2: string | null
    bidan: string | null
    bidan2: string | null
    bidan3: string | null
    perawat_luar: string | null
    omloop: string | null
    omloop2: string | null
    omloop3: string | null
    omloop4: string | null
    omloop5: string | null
    dokter_pjanak: string | null
    dokter_umum: string | null
    kode_paket: string
    biayaoperator1: number | null
    biayaoperator2: number | null
    biayaoperator3: number | null
    biayaasisten_operator1: number | null
    biayaasisten_operator2: number | null
    biayaasisten_operator3: number | null
    biayainstrumen: number | null
    biayadokter_anak: number | null
    biayaperawaat_resusitas: number | null
    biayadokter_anestesi: number | null
    biayaasisten_anestesi: number | null
    biayaasisten_anestesi2: number | null
    biayabidan: number | null
    biayabidan2: number | null
    biayabidan3: number | null
    biayaperawat_luar: number | null
    biayaalat: number | null
    biayasewaok: number | null
    akomodasi: number | null
    bagian_rs: number | null
    biaya_omloop: number | null
    biaya_omloop2: number | null
    biaya_omloop3: number | null
    biaya_omloop4: number | null
    biaya_omloop5: number | null
    biayasarpras: number | null
    biaya_dokter_pjanak: number | null
    biaya_dokter_umum: number | null
    status: string | null
    _count: OperasiCountAggregateOutputType | null
    _avg: OperasiAvgAggregateOutputType | null
    _sum: OperasiSumAggregateOutputType | null
    _min: OperasiMinAggregateOutputType | null
    _max: OperasiMaxAggregateOutputType | null
  }

  type GetOperasiGroupByPayload<T extends OperasiGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OperasiGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OperasiGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OperasiGroupByOutputType[P]>
            : GetScalarType<T[P], OperasiGroupByOutputType[P]>
        }
      >
    >


  export type OperasiSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    no_rawat?: boolean
    tgl_operasi?: boolean
    jenis_anasthesi?: boolean
    kategori?: boolean
    operator1?: boolean
    operator2?: boolean
    operator3?: boolean
    asisten_operator1?: boolean
    asisten_operator2?: boolean
    asisten_operator3?: boolean
    instrumen?: boolean
    dokter_anak?: boolean
    perawaat_resusitas?: boolean
    dokter_anestesi?: boolean
    asisten_anestesi?: boolean
    asisten_anestesi2?: boolean
    bidan?: boolean
    bidan2?: boolean
    bidan3?: boolean
    perawat_luar?: boolean
    omloop?: boolean
    omloop2?: boolean
    omloop3?: boolean
    omloop4?: boolean
    omloop5?: boolean
    dokter_pjanak?: boolean
    dokter_umum?: boolean
    kode_paket?: boolean
    biayaoperator1?: boolean
    biayaoperator2?: boolean
    biayaoperator3?: boolean
    biayaasisten_operator1?: boolean
    biayaasisten_operator2?: boolean
    biayaasisten_operator3?: boolean
    biayainstrumen?: boolean
    biayadokter_anak?: boolean
    biayaperawaat_resusitas?: boolean
    biayadokter_anestesi?: boolean
    biayaasisten_anestesi?: boolean
    biayaasisten_anestesi2?: boolean
    biayabidan?: boolean
    biayabidan2?: boolean
    biayabidan3?: boolean
    biayaperawat_luar?: boolean
    biayaalat?: boolean
    biayasewaok?: boolean
    akomodasi?: boolean
    bagian_rs?: boolean
    biaya_omloop?: boolean
    biaya_omloop2?: boolean
    biaya_omloop3?: boolean
    biaya_omloop4?: boolean
    biaya_omloop5?: boolean
    biayasarpras?: boolean
    biaya_dokter_pjanak?: boolean
    biaya_dokter_umum?: boolean
    status?: boolean
  }, ExtArgs["result"]["operasi"]>



  export type OperasiSelectScalar = {
    no_rawat?: boolean
    tgl_operasi?: boolean
    jenis_anasthesi?: boolean
    kategori?: boolean
    operator1?: boolean
    operator2?: boolean
    operator3?: boolean
    asisten_operator1?: boolean
    asisten_operator2?: boolean
    asisten_operator3?: boolean
    instrumen?: boolean
    dokter_anak?: boolean
    perawaat_resusitas?: boolean
    dokter_anestesi?: boolean
    asisten_anestesi?: boolean
    asisten_anestesi2?: boolean
    bidan?: boolean
    bidan2?: boolean
    bidan3?: boolean
    perawat_luar?: boolean
    omloop?: boolean
    omloop2?: boolean
    omloop3?: boolean
    omloop4?: boolean
    omloop5?: boolean
    dokter_pjanak?: boolean
    dokter_umum?: boolean
    kode_paket?: boolean
    biayaoperator1?: boolean
    biayaoperator2?: boolean
    biayaoperator3?: boolean
    biayaasisten_operator1?: boolean
    biayaasisten_operator2?: boolean
    biayaasisten_operator3?: boolean
    biayainstrumen?: boolean
    biayadokter_anak?: boolean
    biayaperawaat_resusitas?: boolean
    biayadokter_anestesi?: boolean
    biayaasisten_anestesi?: boolean
    biayaasisten_anestesi2?: boolean
    biayabidan?: boolean
    biayabidan2?: boolean
    biayabidan3?: boolean
    biayaperawat_luar?: boolean
    biayaalat?: boolean
    biayasewaok?: boolean
    akomodasi?: boolean
    bagian_rs?: boolean
    biaya_omloop?: boolean
    biaya_omloop2?: boolean
    biaya_omloop3?: boolean
    biaya_omloop4?: boolean
    biaya_omloop5?: boolean
    biayasarpras?: boolean
    biaya_dokter_pjanak?: boolean
    biaya_dokter_umum?: boolean
    status?: boolean
  }

  export type OperasiOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"no_rawat" | "tgl_operasi" | "jenis_anasthesi" | "kategori" | "operator1" | "operator2" | "operator3" | "asisten_operator1" | "asisten_operator2" | "asisten_operator3" | "instrumen" | "dokter_anak" | "perawaat_resusitas" | "dokter_anestesi" | "asisten_anestesi" | "asisten_anestesi2" | "bidan" | "bidan2" | "bidan3" | "perawat_luar" | "omloop" | "omloop2" | "omloop3" | "omloop4" | "omloop5" | "dokter_pjanak" | "dokter_umum" | "kode_paket" | "biayaoperator1" | "biayaoperator2" | "biayaoperator3" | "biayaasisten_operator1" | "biayaasisten_operator2" | "biayaasisten_operator3" | "biayainstrumen" | "biayadokter_anak" | "biayaperawaat_resusitas" | "biayadokter_anestesi" | "biayaasisten_anestesi" | "biayaasisten_anestesi2" | "biayabidan" | "biayabidan2" | "biayabidan3" | "biayaperawat_luar" | "biayaalat" | "biayasewaok" | "akomodasi" | "bagian_rs" | "biaya_omloop" | "biaya_omloop2" | "biaya_omloop3" | "biaya_omloop4" | "biaya_omloop5" | "biayasarpras" | "biaya_dokter_pjanak" | "biaya_dokter_umum" | "status", ExtArgs["result"]["operasi"]>

  export type $OperasiPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Operasi"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      no_rawat: string
      tgl_operasi: Date
      jenis_anasthesi: string | null
      kategori: string | null
      operator1: string
      operator2: string | null
      operator3: string | null
      asisten_operator1: string | null
      asisten_operator2: string | null
      asisten_operator3: string | null
      instrumen: string | null
      dokter_anak: string | null
      perawaat_resusitas: string | null
      dokter_anestesi: string | null
      asisten_anestesi: string | null
      asisten_anestesi2: string | null
      bidan: string | null
      bidan2: string | null
      bidan3: string | null
      perawat_luar: string | null
      omloop: string | null
      omloop2: string | null
      omloop3: string | null
      omloop4: string | null
      omloop5: string | null
      dokter_pjanak: string | null
      dokter_umum: string | null
      kode_paket: string
      biayaoperator1: number | null
      biayaoperator2: number | null
      biayaoperator3: number | null
      biayaasisten_operator1: number | null
      biayaasisten_operator2: number | null
      biayaasisten_operator3: number | null
      biayainstrumen: number | null
      biayadokter_anak: number | null
      biayaperawaat_resusitas: number | null
      biayadokter_anestesi: number | null
      biayaasisten_anestesi: number | null
      biayaasisten_anestesi2: number | null
      biayabidan: number | null
      biayabidan2: number | null
      biayabidan3: number | null
      biayaperawat_luar: number | null
      biayaalat: number | null
      biayasewaok: number | null
      akomodasi: number | null
      bagian_rs: number | null
      biaya_omloop: number | null
      biaya_omloop2: number | null
      biaya_omloop3: number | null
      biaya_omloop4: number | null
      biaya_omloop5: number | null
      biayasarpras: number | null
      biaya_dokter_pjanak: number | null
      biaya_dokter_umum: number | null
      status: string | null
    }, ExtArgs["result"]["operasi"]>
    composites: {}
  }

  type OperasiGetPayload<S extends boolean | null | undefined | OperasiDefaultArgs> = $Result.GetResult<Prisma.$OperasiPayload, S>

  type OperasiCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OperasiFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OperasiCountAggregateInputType | true
    }

  export interface OperasiDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Operasi'], meta: { name: 'Operasi' } }
    /**
     * Find zero or one Operasi that matches the filter.
     * @param {OperasiFindUniqueArgs} args - Arguments to find a Operasi
     * @example
     * // Get one Operasi
     * const operasi = await prisma.operasi.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OperasiFindUniqueArgs>(args: SelectSubset<T, OperasiFindUniqueArgs<ExtArgs>>): Prisma__OperasiClient<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Operasi that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OperasiFindUniqueOrThrowArgs} args - Arguments to find a Operasi
     * @example
     * // Get one Operasi
     * const operasi = await prisma.operasi.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OperasiFindUniqueOrThrowArgs>(args: SelectSubset<T, OperasiFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OperasiClient<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Operasi that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperasiFindFirstArgs} args - Arguments to find a Operasi
     * @example
     * // Get one Operasi
     * const operasi = await prisma.operasi.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OperasiFindFirstArgs>(args?: SelectSubset<T, OperasiFindFirstArgs<ExtArgs>>): Prisma__OperasiClient<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Operasi that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperasiFindFirstOrThrowArgs} args - Arguments to find a Operasi
     * @example
     * // Get one Operasi
     * const operasi = await prisma.operasi.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OperasiFindFirstOrThrowArgs>(args?: SelectSubset<T, OperasiFindFirstOrThrowArgs<ExtArgs>>): Prisma__OperasiClient<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Operasis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperasiFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Operasis
     * const operasis = await prisma.operasi.findMany()
     * 
     * // Get first 10 Operasis
     * const operasis = await prisma.operasi.findMany({ take: 10 })
     * 
     * // Only select the `no_rawat`
     * const operasiWithNo_rawatOnly = await prisma.operasi.findMany({ select: { no_rawat: true } })
     * 
     */
    findMany<T extends OperasiFindManyArgs>(args?: SelectSubset<T, OperasiFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Operasi.
     * @param {OperasiCreateArgs} args - Arguments to create a Operasi.
     * @example
     * // Create one Operasi
     * const Operasi = await prisma.operasi.create({
     *   data: {
     *     // ... data to create a Operasi
     *   }
     * })
     * 
     */
    create<T extends OperasiCreateArgs>(args: SelectSubset<T, OperasiCreateArgs<ExtArgs>>): Prisma__OperasiClient<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Operasis.
     * @param {OperasiCreateManyArgs} args - Arguments to create many Operasis.
     * @example
     * // Create many Operasis
     * const operasi = await prisma.operasi.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OperasiCreateManyArgs>(args?: SelectSubset<T, OperasiCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Operasi.
     * @param {OperasiDeleteArgs} args - Arguments to delete one Operasi.
     * @example
     * // Delete one Operasi
     * const Operasi = await prisma.operasi.delete({
     *   where: {
     *     // ... filter to delete one Operasi
     *   }
     * })
     * 
     */
    delete<T extends OperasiDeleteArgs>(args: SelectSubset<T, OperasiDeleteArgs<ExtArgs>>): Prisma__OperasiClient<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Operasi.
     * @param {OperasiUpdateArgs} args - Arguments to update one Operasi.
     * @example
     * // Update one Operasi
     * const operasi = await prisma.operasi.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OperasiUpdateArgs>(args: SelectSubset<T, OperasiUpdateArgs<ExtArgs>>): Prisma__OperasiClient<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Operasis.
     * @param {OperasiDeleteManyArgs} args - Arguments to filter Operasis to delete.
     * @example
     * // Delete a few Operasis
     * const { count } = await prisma.operasi.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OperasiDeleteManyArgs>(args?: SelectSubset<T, OperasiDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Operasis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperasiUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Operasis
     * const operasi = await prisma.operasi.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OperasiUpdateManyArgs>(args: SelectSubset<T, OperasiUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Operasi.
     * @param {OperasiUpsertArgs} args - Arguments to update or create a Operasi.
     * @example
     * // Update or create a Operasi
     * const operasi = await prisma.operasi.upsert({
     *   create: {
     *     // ... data to create a Operasi
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Operasi we want to update
     *   }
     * })
     */
    upsert<T extends OperasiUpsertArgs>(args: SelectSubset<T, OperasiUpsertArgs<ExtArgs>>): Prisma__OperasiClient<$Result.GetResult<Prisma.$OperasiPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Operasis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperasiCountArgs} args - Arguments to filter Operasis to count.
     * @example
     * // Count the number of Operasis
     * const count = await prisma.operasi.count({
     *   where: {
     *     // ... the filter for the Operasis we want to count
     *   }
     * })
    **/
    count<T extends OperasiCountArgs>(
      args?: Subset<T, OperasiCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OperasiCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Operasi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperasiAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OperasiAggregateArgs>(args: Subset<T, OperasiAggregateArgs>): Prisma.PrismaPromise<GetOperasiAggregateType<T>>

    /**
     * Group by Operasi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperasiGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OperasiGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OperasiGroupByArgs['orderBy'] }
        : { orderBy?: OperasiGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OperasiGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOperasiGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Operasi model
   */
  readonly fields: OperasiFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Operasi.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OperasiClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Operasi model
   */
  interface OperasiFieldRefs {
    readonly no_rawat: FieldRef<"Operasi", 'String'>
    readonly tgl_operasi: FieldRef<"Operasi", 'DateTime'>
    readonly jenis_anasthesi: FieldRef<"Operasi", 'String'>
    readonly kategori: FieldRef<"Operasi", 'String'>
    readonly operator1: FieldRef<"Operasi", 'String'>
    readonly operator2: FieldRef<"Operasi", 'String'>
    readonly operator3: FieldRef<"Operasi", 'String'>
    readonly asisten_operator1: FieldRef<"Operasi", 'String'>
    readonly asisten_operator2: FieldRef<"Operasi", 'String'>
    readonly asisten_operator3: FieldRef<"Operasi", 'String'>
    readonly instrumen: FieldRef<"Operasi", 'String'>
    readonly dokter_anak: FieldRef<"Operasi", 'String'>
    readonly perawaat_resusitas: FieldRef<"Operasi", 'String'>
    readonly dokter_anestesi: FieldRef<"Operasi", 'String'>
    readonly asisten_anestesi: FieldRef<"Operasi", 'String'>
    readonly asisten_anestesi2: FieldRef<"Operasi", 'String'>
    readonly bidan: FieldRef<"Operasi", 'String'>
    readonly bidan2: FieldRef<"Operasi", 'String'>
    readonly bidan3: FieldRef<"Operasi", 'String'>
    readonly perawat_luar: FieldRef<"Operasi", 'String'>
    readonly omloop: FieldRef<"Operasi", 'String'>
    readonly omloop2: FieldRef<"Operasi", 'String'>
    readonly omloop3: FieldRef<"Operasi", 'String'>
    readonly omloop4: FieldRef<"Operasi", 'String'>
    readonly omloop5: FieldRef<"Operasi", 'String'>
    readonly dokter_pjanak: FieldRef<"Operasi", 'String'>
    readonly dokter_umum: FieldRef<"Operasi", 'String'>
    readonly kode_paket: FieldRef<"Operasi", 'String'>
    readonly biayaoperator1: FieldRef<"Operasi", 'Float'>
    readonly biayaoperator2: FieldRef<"Operasi", 'Float'>
    readonly biayaoperator3: FieldRef<"Operasi", 'Float'>
    readonly biayaasisten_operator1: FieldRef<"Operasi", 'Float'>
    readonly biayaasisten_operator2: FieldRef<"Operasi", 'Float'>
    readonly biayaasisten_operator3: FieldRef<"Operasi", 'Float'>
    readonly biayainstrumen: FieldRef<"Operasi", 'Float'>
    readonly biayadokter_anak: FieldRef<"Operasi", 'Float'>
    readonly biayaperawaat_resusitas: FieldRef<"Operasi", 'Float'>
    readonly biayadokter_anestesi: FieldRef<"Operasi", 'Float'>
    readonly biayaasisten_anestesi: FieldRef<"Operasi", 'Float'>
    readonly biayaasisten_anestesi2: FieldRef<"Operasi", 'Float'>
    readonly biayabidan: FieldRef<"Operasi", 'Float'>
    readonly biayabidan2: FieldRef<"Operasi", 'Float'>
    readonly biayabidan3: FieldRef<"Operasi", 'Float'>
    readonly biayaperawat_luar: FieldRef<"Operasi", 'Float'>
    readonly biayaalat: FieldRef<"Operasi", 'Float'>
    readonly biayasewaok: FieldRef<"Operasi", 'Float'>
    readonly akomodasi: FieldRef<"Operasi", 'Float'>
    readonly bagian_rs: FieldRef<"Operasi", 'Float'>
    readonly biaya_omloop: FieldRef<"Operasi", 'Float'>
    readonly biaya_omloop2: FieldRef<"Operasi", 'Float'>
    readonly biaya_omloop3: FieldRef<"Operasi", 'Float'>
    readonly biaya_omloop4: FieldRef<"Operasi", 'Float'>
    readonly biaya_omloop5: FieldRef<"Operasi", 'Float'>
    readonly biayasarpras: FieldRef<"Operasi", 'Float'>
    readonly biaya_dokter_pjanak: FieldRef<"Operasi", 'Float'>
    readonly biaya_dokter_umum: FieldRef<"Operasi", 'Float'>
    readonly status: FieldRef<"Operasi", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Operasi findUnique
   */
  export type OperasiFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * Filter, which Operasi to fetch.
     */
    where: OperasiWhereUniqueInput
  }

  /**
   * Operasi findUniqueOrThrow
   */
  export type OperasiFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * Filter, which Operasi to fetch.
     */
    where: OperasiWhereUniqueInput
  }

  /**
   * Operasi findFirst
   */
  export type OperasiFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * Filter, which Operasi to fetch.
     */
    where?: OperasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Operasis to fetch.
     */
    orderBy?: OperasiOrderByWithRelationInput | OperasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Operasis.
     */
    cursor?: OperasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Operasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Operasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Operasis.
     */
    distinct?: OperasiScalarFieldEnum | OperasiScalarFieldEnum[]
  }

  /**
   * Operasi findFirstOrThrow
   */
  export type OperasiFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * Filter, which Operasi to fetch.
     */
    where?: OperasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Operasis to fetch.
     */
    orderBy?: OperasiOrderByWithRelationInput | OperasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Operasis.
     */
    cursor?: OperasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Operasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Operasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Operasis.
     */
    distinct?: OperasiScalarFieldEnum | OperasiScalarFieldEnum[]
  }

  /**
   * Operasi findMany
   */
  export type OperasiFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * Filter, which Operasis to fetch.
     */
    where?: OperasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Operasis to fetch.
     */
    orderBy?: OperasiOrderByWithRelationInput | OperasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Operasis.
     */
    cursor?: OperasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Operasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Operasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Operasis.
     */
    distinct?: OperasiScalarFieldEnum | OperasiScalarFieldEnum[]
  }

  /**
   * Operasi create
   */
  export type OperasiCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * The data needed to create a Operasi.
     */
    data: XOR<OperasiCreateInput, OperasiUncheckedCreateInput>
  }

  /**
   * Operasi createMany
   */
  export type OperasiCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Operasis.
     */
    data: OperasiCreateManyInput | OperasiCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Operasi update
   */
  export type OperasiUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * The data needed to update a Operasi.
     */
    data: XOR<OperasiUpdateInput, OperasiUncheckedUpdateInput>
    /**
     * Choose, which Operasi to update.
     */
    where: OperasiWhereUniqueInput
  }

  /**
   * Operasi updateMany
   */
  export type OperasiUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Operasis.
     */
    data: XOR<OperasiUpdateManyMutationInput, OperasiUncheckedUpdateManyInput>
    /**
     * Filter which Operasis to update
     */
    where?: OperasiWhereInput
    /**
     * Limit how many Operasis to update.
     */
    limit?: number
  }

  /**
   * Operasi upsert
   */
  export type OperasiUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * The filter to search for the Operasi to update in case it exists.
     */
    where: OperasiWhereUniqueInput
    /**
     * In case the Operasi found by the `where` argument doesn't exist, create a new Operasi with this data.
     */
    create: XOR<OperasiCreateInput, OperasiUncheckedCreateInput>
    /**
     * In case the Operasi was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OperasiUpdateInput, OperasiUncheckedUpdateInput>
  }

  /**
   * Operasi delete
   */
  export type OperasiDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
    /**
     * Filter which Operasi to delete.
     */
    where: OperasiWhereUniqueInput
  }

  /**
   * Operasi deleteMany
   */
  export type OperasiDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Operasis to delete
     */
    where?: OperasiWhereInput
    /**
     * Limit how many Operasis to delete.
     */
    limit?: number
  }

  /**
   * Operasi without action
   */
  export type OperasiDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operasi
     */
    select?: OperasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Operasi
     */
    omit?: OperasiOmit<ExtArgs> | null
  }


  /**
   * Model Opname
   */

  export type AggregateOpname = {
    _count: OpnameCountAggregateOutputType | null
    _avg: OpnameAvgAggregateOutputType | null
    _sum: OpnameSumAggregateOutputType | null
    _min: OpnameMinAggregateOutputType | null
    _max: OpnameMaxAggregateOutputType | null
  }

  export type OpnameAvgAggregateOutputType = {
    h_beli: number | null
    stok: number | null
    real: number | null
    selisih: number | null
    nomihilang: number | null
    lebih: number | null
    nomilebih: number | null
  }

  export type OpnameSumAggregateOutputType = {
    h_beli: number | null
    stok: number | null
    real: number | null
    selisih: number | null
    nomihilang: number | null
    lebih: number | null
    nomilebih: number | null
  }

  export type OpnameMinAggregateOutputType = {
    kode_brng: string | null
    h_beli: number | null
    tanggal: Date | null
    stok: number | null
    real: number | null
    selisih: number | null
    nomihilang: number | null
    lebih: number | null
    nomilebih: number | null
    keterangan: string | null
    kd_bangsal: string | null
    no_batch: string | null
    no_faktur: string | null
  }

  export type OpnameMaxAggregateOutputType = {
    kode_brng: string | null
    h_beli: number | null
    tanggal: Date | null
    stok: number | null
    real: number | null
    selisih: number | null
    nomihilang: number | null
    lebih: number | null
    nomilebih: number | null
    keterangan: string | null
    kd_bangsal: string | null
    no_batch: string | null
    no_faktur: string | null
  }

  export type OpnameCountAggregateOutputType = {
    kode_brng: number
    h_beli: number
    tanggal: number
    stok: number
    real: number
    selisih: number
    nomihilang: number
    lebih: number
    nomilebih: number
    keterangan: number
    kd_bangsal: number
    no_batch: number
    no_faktur: number
    _all: number
  }


  export type OpnameAvgAggregateInputType = {
    h_beli?: true
    stok?: true
    real?: true
    selisih?: true
    nomihilang?: true
    lebih?: true
    nomilebih?: true
  }

  export type OpnameSumAggregateInputType = {
    h_beli?: true
    stok?: true
    real?: true
    selisih?: true
    nomihilang?: true
    lebih?: true
    nomilebih?: true
  }

  export type OpnameMinAggregateInputType = {
    kode_brng?: true
    h_beli?: true
    tanggal?: true
    stok?: true
    real?: true
    selisih?: true
    nomihilang?: true
    lebih?: true
    nomilebih?: true
    keterangan?: true
    kd_bangsal?: true
    no_batch?: true
    no_faktur?: true
  }

  export type OpnameMaxAggregateInputType = {
    kode_brng?: true
    h_beli?: true
    tanggal?: true
    stok?: true
    real?: true
    selisih?: true
    nomihilang?: true
    lebih?: true
    nomilebih?: true
    keterangan?: true
    kd_bangsal?: true
    no_batch?: true
    no_faktur?: true
  }

  export type OpnameCountAggregateInputType = {
    kode_brng?: true
    h_beli?: true
    tanggal?: true
    stok?: true
    real?: true
    selisih?: true
    nomihilang?: true
    lebih?: true
    nomilebih?: true
    keterangan?: true
    kd_bangsal?: true
    no_batch?: true
    no_faktur?: true
    _all?: true
  }

  export type OpnameAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Opname to aggregate.
     */
    where?: OpnameWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Opnames to fetch.
     */
    orderBy?: OpnameOrderByWithRelationInput | OpnameOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OpnameWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Opnames from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Opnames.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Opnames
    **/
    _count?: true | OpnameCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OpnameAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OpnameSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OpnameMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OpnameMaxAggregateInputType
  }

  export type GetOpnameAggregateType<T extends OpnameAggregateArgs> = {
        [P in keyof T & keyof AggregateOpname]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOpname[P]>
      : GetScalarType<T[P], AggregateOpname[P]>
  }




  export type OpnameGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OpnameWhereInput
    orderBy?: OpnameOrderByWithAggregationInput | OpnameOrderByWithAggregationInput[]
    by: OpnameScalarFieldEnum[] | OpnameScalarFieldEnum
    having?: OpnameScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OpnameCountAggregateInputType | true
    _avg?: OpnameAvgAggregateInputType
    _sum?: OpnameSumAggregateInputType
    _min?: OpnameMinAggregateInputType
    _max?: OpnameMaxAggregateInputType
  }

  export type OpnameGroupByOutputType = {
    kode_brng: string
    h_beli: number | null
    tanggal: Date
    stok: number | null
    real: number | null
    selisih: number | null
    nomihilang: number | null
    lebih: number | null
    nomilebih: number | null
    keterangan: string | null
    kd_bangsal: string
    no_batch: string
    no_faktur: string
    _count: OpnameCountAggregateOutputType | null
    _avg: OpnameAvgAggregateOutputType | null
    _sum: OpnameSumAggregateOutputType | null
    _min: OpnameMinAggregateOutputType | null
    _max: OpnameMaxAggregateOutputType | null
  }

  type GetOpnameGroupByPayload<T extends OpnameGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OpnameGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OpnameGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OpnameGroupByOutputType[P]>
            : GetScalarType<T[P], OpnameGroupByOutputType[P]>
        }
      >
    >


  export type OpnameSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    kode_brng?: boolean
    h_beli?: boolean
    tanggal?: boolean
    stok?: boolean
    real?: boolean
    selisih?: boolean
    nomihilang?: boolean
    lebih?: boolean
    nomilebih?: boolean
    keterangan?: boolean
    kd_bangsal?: boolean
    no_batch?: boolean
    no_faktur?: boolean
  }, ExtArgs["result"]["opname"]>



  export type OpnameSelectScalar = {
    kode_brng?: boolean
    h_beli?: boolean
    tanggal?: boolean
    stok?: boolean
    real?: boolean
    selisih?: boolean
    nomihilang?: boolean
    lebih?: boolean
    nomilebih?: boolean
    keterangan?: boolean
    kd_bangsal?: boolean
    no_batch?: boolean
    no_faktur?: boolean
  }

  export type OpnameOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"kode_brng" | "h_beli" | "tanggal" | "stok" | "real" | "selisih" | "nomihilang" | "lebih" | "nomilebih" | "keterangan" | "kd_bangsal" | "no_batch" | "no_faktur", ExtArgs["result"]["opname"]>

  export type $OpnamePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Opname"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      kode_brng: string
      h_beli: number | null
      tanggal: Date
      stok: number | null
      real: number | null
      selisih: number | null
      nomihilang: number | null
      lebih: number | null
      nomilebih: number | null
      keterangan: string | null
      kd_bangsal: string
      no_batch: string
      no_faktur: string
    }, ExtArgs["result"]["opname"]>
    composites: {}
  }

  type OpnameGetPayload<S extends boolean | null | undefined | OpnameDefaultArgs> = $Result.GetResult<Prisma.$OpnamePayload, S>

  type OpnameCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OpnameFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OpnameCountAggregateInputType | true
    }

  export interface OpnameDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Opname'], meta: { name: 'Opname' } }
    /**
     * Find zero or one Opname that matches the filter.
     * @param {OpnameFindUniqueArgs} args - Arguments to find a Opname
     * @example
     * // Get one Opname
     * const opname = await prisma.opname.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OpnameFindUniqueArgs>(args: SelectSubset<T, OpnameFindUniqueArgs<ExtArgs>>): Prisma__OpnameClient<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Opname that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OpnameFindUniqueOrThrowArgs} args - Arguments to find a Opname
     * @example
     * // Get one Opname
     * const opname = await prisma.opname.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OpnameFindUniqueOrThrowArgs>(args: SelectSubset<T, OpnameFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OpnameClient<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Opname that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OpnameFindFirstArgs} args - Arguments to find a Opname
     * @example
     * // Get one Opname
     * const opname = await prisma.opname.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OpnameFindFirstArgs>(args?: SelectSubset<T, OpnameFindFirstArgs<ExtArgs>>): Prisma__OpnameClient<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Opname that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OpnameFindFirstOrThrowArgs} args - Arguments to find a Opname
     * @example
     * // Get one Opname
     * const opname = await prisma.opname.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OpnameFindFirstOrThrowArgs>(args?: SelectSubset<T, OpnameFindFirstOrThrowArgs<ExtArgs>>): Prisma__OpnameClient<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Opnames that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OpnameFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Opnames
     * const opnames = await prisma.opname.findMany()
     * 
     * // Get first 10 Opnames
     * const opnames = await prisma.opname.findMany({ take: 10 })
     * 
     * // Only select the `kode_brng`
     * const opnameWithKode_brngOnly = await prisma.opname.findMany({ select: { kode_brng: true } })
     * 
     */
    findMany<T extends OpnameFindManyArgs>(args?: SelectSubset<T, OpnameFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Opname.
     * @param {OpnameCreateArgs} args - Arguments to create a Opname.
     * @example
     * // Create one Opname
     * const Opname = await prisma.opname.create({
     *   data: {
     *     // ... data to create a Opname
     *   }
     * })
     * 
     */
    create<T extends OpnameCreateArgs>(args: SelectSubset<T, OpnameCreateArgs<ExtArgs>>): Prisma__OpnameClient<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Opnames.
     * @param {OpnameCreateManyArgs} args - Arguments to create many Opnames.
     * @example
     * // Create many Opnames
     * const opname = await prisma.opname.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OpnameCreateManyArgs>(args?: SelectSubset<T, OpnameCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Opname.
     * @param {OpnameDeleteArgs} args - Arguments to delete one Opname.
     * @example
     * // Delete one Opname
     * const Opname = await prisma.opname.delete({
     *   where: {
     *     // ... filter to delete one Opname
     *   }
     * })
     * 
     */
    delete<T extends OpnameDeleteArgs>(args: SelectSubset<T, OpnameDeleteArgs<ExtArgs>>): Prisma__OpnameClient<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Opname.
     * @param {OpnameUpdateArgs} args - Arguments to update one Opname.
     * @example
     * // Update one Opname
     * const opname = await prisma.opname.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OpnameUpdateArgs>(args: SelectSubset<T, OpnameUpdateArgs<ExtArgs>>): Prisma__OpnameClient<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Opnames.
     * @param {OpnameDeleteManyArgs} args - Arguments to filter Opnames to delete.
     * @example
     * // Delete a few Opnames
     * const { count } = await prisma.opname.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OpnameDeleteManyArgs>(args?: SelectSubset<T, OpnameDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Opnames.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OpnameUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Opnames
     * const opname = await prisma.opname.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OpnameUpdateManyArgs>(args: SelectSubset<T, OpnameUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Opname.
     * @param {OpnameUpsertArgs} args - Arguments to update or create a Opname.
     * @example
     * // Update or create a Opname
     * const opname = await prisma.opname.upsert({
     *   create: {
     *     // ... data to create a Opname
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Opname we want to update
     *   }
     * })
     */
    upsert<T extends OpnameUpsertArgs>(args: SelectSubset<T, OpnameUpsertArgs<ExtArgs>>): Prisma__OpnameClient<$Result.GetResult<Prisma.$OpnamePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Opnames.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OpnameCountArgs} args - Arguments to filter Opnames to count.
     * @example
     * // Count the number of Opnames
     * const count = await prisma.opname.count({
     *   where: {
     *     // ... the filter for the Opnames we want to count
     *   }
     * })
    **/
    count<T extends OpnameCountArgs>(
      args?: Subset<T, OpnameCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OpnameCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Opname.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OpnameAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OpnameAggregateArgs>(args: Subset<T, OpnameAggregateArgs>): Prisma.PrismaPromise<GetOpnameAggregateType<T>>

    /**
     * Group by Opname.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OpnameGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OpnameGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OpnameGroupByArgs['orderBy'] }
        : { orderBy?: OpnameGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OpnameGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOpnameGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Opname model
   */
  readonly fields: OpnameFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Opname.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OpnameClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Opname model
   */
  interface OpnameFieldRefs {
    readonly kode_brng: FieldRef<"Opname", 'String'>
    readonly h_beli: FieldRef<"Opname", 'Float'>
    readonly tanggal: FieldRef<"Opname", 'DateTime'>
    readonly stok: FieldRef<"Opname", 'Float'>
    readonly real: FieldRef<"Opname", 'Float'>
    readonly selisih: FieldRef<"Opname", 'Float'>
    readonly nomihilang: FieldRef<"Opname", 'Float'>
    readonly lebih: FieldRef<"Opname", 'Float'>
    readonly nomilebih: FieldRef<"Opname", 'Float'>
    readonly keterangan: FieldRef<"Opname", 'String'>
    readonly kd_bangsal: FieldRef<"Opname", 'String'>
    readonly no_batch: FieldRef<"Opname", 'String'>
    readonly no_faktur: FieldRef<"Opname", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Opname findUnique
   */
  export type OpnameFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * Filter, which Opname to fetch.
     */
    where: OpnameWhereUniqueInput
  }

  /**
   * Opname findUniqueOrThrow
   */
  export type OpnameFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * Filter, which Opname to fetch.
     */
    where: OpnameWhereUniqueInput
  }

  /**
   * Opname findFirst
   */
  export type OpnameFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * Filter, which Opname to fetch.
     */
    where?: OpnameWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Opnames to fetch.
     */
    orderBy?: OpnameOrderByWithRelationInput | OpnameOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Opnames.
     */
    cursor?: OpnameWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Opnames from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Opnames.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Opnames.
     */
    distinct?: OpnameScalarFieldEnum | OpnameScalarFieldEnum[]
  }

  /**
   * Opname findFirstOrThrow
   */
  export type OpnameFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * Filter, which Opname to fetch.
     */
    where?: OpnameWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Opnames to fetch.
     */
    orderBy?: OpnameOrderByWithRelationInput | OpnameOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Opnames.
     */
    cursor?: OpnameWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Opnames from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Opnames.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Opnames.
     */
    distinct?: OpnameScalarFieldEnum | OpnameScalarFieldEnum[]
  }

  /**
   * Opname findMany
   */
  export type OpnameFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * Filter, which Opnames to fetch.
     */
    where?: OpnameWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Opnames to fetch.
     */
    orderBy?: OpnameOrderByWithRelationInput | OpnameOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Opnames.
     */
    cursor?: OpnameWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Opnames from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Opnames.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Opnames.
     */
    distinct?: OpnameScalarFieldEnum | OpnameScalarFieldEnum[]
  }

  /**
   * Opname create
   */
  export type OpnameCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * The data needed to create a Opname.
     */
    data: XOR<OpnameCreateInput, OpnameUncheckedCreateInput>
  }

  /**
   * Opname createMany
   */
  export type OpnameCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Opnames.
     */
    data: OpnameCreateManyInput | OpnameCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Opname update
   */
  export type OpnameUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * The data needed to update a Opname.
     */
    data: XOR<OpnameUpdateInput, OpnameUncheckedUpdateInput>
    /**
     * Choose, which Opname to update.
     */
    where: OpnameWhereUniqueInput
  }

  /**
   * Opname updateMany
   */
  export type OpnameUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Opnames.
     */
    data: XOR<OpnameUpdateManyMutationInput, OpnameUncheckedUpdateManyInput>
    /**
     * Filter which Opnames to update
     */
    where?: OpnameWhereInput
    /**
     * Limit how many Opnames to update.
     */
    limit?: number
  }

  /**
   * Opname upsert
   */
  export type OpnameUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * The filter to search for the Opname to update in case it exists.
     */
    where: OpnameWhereUniqueInput
    /**
     * In case the Opname found by the `where` argument doesn't exist, create a new Opname with this data.
     */
    create: XOR<OpnameCreateInput, OpnameUncheckedCreateInput>
    /**
     * In case the Opname was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OpnameUpdateInput, OpnameUncheckedUpdateInput>
  }

  /**
   * Opname delete
   */
  export type OpnameDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
    /**
     * Filter which Opname to delete.
     */
    where: OpnameWhereUniqueInput
  }

  /**
   * Opname deleteMany
   */
  export type OpnameDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Opnames to delete
     */
    where?: OpnameWhereInput
    /**
     * Limit how many Opnames to delete.
     */
    limit?: number
  }

  /**
   * Opname without action
   */
  export type OpnameDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Opname
     */
    select?: OpnameSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Opname
     */
    omit?: OpnameOmit<ExtArgs> | null
  }


  /**
   * Model PeriksaLab
   */

  export type AggregatePeriksaLab = {
    _count: PeriksaLabCountAggregateOutputType | null
    _avg: PeriksaLabAvgAggregateOutputType | null
    _sum: PeriksaLabSumAggregateOutputType | null
    _min: PeriksaLabMinAggregateOutputType | null
    _max: PeriksaLabMaxAggregateOutputType | null
  }

  export type PeriksaLabAvgAggregateOutputType = {
    bagian_rs: number | null
    bhp: number | null
    tarif_perujuk: number | null
    tarif_tindakan_dokter: number | null
    tarif_tindakan_petugas: number | null
    kso: number | null
    menejemen: number | null
    biaya: number | null
  }

  export type PeriksaLabSumAggregateOutputType = {
    bagian_rs: number | null
    bhp: number | null
    tarif_perujuk: number | null
    tarif_tindakan_dokter: number | null
    tarif_tindakan_petugas: number | null
    kso: number | null
    menejemen: number | null
    biaya: number | null
  }

  export type PeriksaLabMinAggregateOutputType = {
    no_rawat: string | null
    nip: string | null
    kd_jenis_prw: string | null
    tgl_periksa: Date | null
    jam: Date | null
    dokter_perujuk: string | null
    bagian_rs: number | null
    bhp: number | null
    tarif_perujuk: number | null
    tarif_tindakan_dokter: number | null
    tarif_tindakan_petugas: number | null
    kso: number | null
    menejemen: number | null
    biaya: number | null
    kd_dokter: string | null
    status: $Enums.StatusPeriksaLab | null
    kategori: $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabMaxAggregateOutputType = {
    no_rawat: string | null
    nip: string | null
    kd_jenis_prw: string | null
    tgl_periksa: Date | null
    jam: Date | null
    dokter_perujuk: string | null
    bagian_rs: number | null
    bhp: number | null
    tarif_perujuk: number | null
    tarif_tindakan_dokter: number | null
    tarif_tindakan_petugas: number | null
    kso: number | null
    menejemen: number | null
    biaya: number | null
    kd_dokter: string | null
    status: $Enums.StatusPeriksaLab | null
    kategori: $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabCountAggregateOutputType = {
    no_rawat: number
    nip: number
    kd_jenis_prw: number
    tgl_periksa: number
    jam: number
    dokter_perujuk: number
    bagian_rs: number
    bhp: number
    tarif_perujuk: number
    tarif_tindakan_dokter: number
    tarif_tindakan_petugas: number
    kso: number
    menejemen: number
    biaya: number
    kd_dokter: number
    status: number
    kategori: number
    _all: number
  }


  export type PeriksaLabAvgAggregateInputType = {
    bagian_rs?: true
    bhp?: true
    tarif_perujuk?: true
    tarif_tindakan_dokter?: true
    tarif_tindakan_petugas?: true
    kso?: true
    menejemen?: true
    biaya?: true
  }

  export type PeriksaLabSumAggregateInputType = {
    bagian_rs?: true
    bhp?: true
    tarif_perujuk?: true
    tarif_tindakan_dokter?: true
    tarif_tindakan_petugas?: true
    kso?: true
    menejemen?: true
    biaya?: true
  }

  export type PeriksaLabMinAggregateInputType = {
    no_rawat?: true
    nip?: true
    kd_jenis_prw?: true
    tgl_periksa?: true
    jam?: true
    dokter_perujuk?: true
    bagian_rs?: true
    bhp?: true
    tarif_perujuk?: true
    tarif_tindakan_dokter?: true
    tarif_tindakan_petugas?: true
    kso?: true
    menejemen?: true
    biaya?: true
    kd_dokter?: true
    status?: true
    kategori?: true
  }

  export type PeriksaLabMaxAggregateInputType = {
    no_rawat?: true
    nip?: true
    kd_jenis_prw?: true
    tgl_periksa?: true
    jam?: true
    dokter_perujuk?: true
    bagian_rs?: true
    bhp?: true
    tarif_perujuk?: true
    tarif_tindakan_dokter?: true
    tarif_tindakan_petugas?: true
    kso?: true
    menejemen?: true
    biaya?: true
    kd_dokter?: true
    status?: true
    kategori?: true
  }

  export type PeriksaLabCountAggregateInputType = {
    no_rawat?: true
    nip?: true
    kd_jenis_prw?: true
    tgl_periksa?: true
    jam?: true
    dokter_perujuk?: true
    bagian_rs?: true
    bhp?: true
    tarif_perujuk?: true
    tarif_tindakan_dokter?: true
    tarif_tindakan_petugas?: true
    kso?: true
    menejemen?: true
    biaya?: true
    kd_dokter?: true
    status?: true
    kategori?: true
    _all?: true
  }

  export type PeriksaLabAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PeriksaLab to aggregate.
     */
    where?: PeriksaLabWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriksaLabs to fetch.
     */
    orderBy?: PeriksaLabOrderByWithRelationInput | PeriksaLabOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PeriksaLabWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriksaLabs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriksaLabs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PeriksaLabs
    **/
    _count?: true | PeriksaLabCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PeriksaLabAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PeriksaLabSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PeriksaLabMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PeriksaLabMaxAggregateInputType
  }

  export type GetPeriksaLabAggregateType<T extends PeriksaLabAggregateArgs> = {
        [P in keyof T & keyof AggregatePeriksaLab]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePeriksaLab[P]>
      : GetScalarType<T[P], AggregatePeriksaLab[P]>
  }




  export type PeriksaLabGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PeriksaLabWhereInput
    orderBy?: PeriksaLabOrderByWithAggregationInput | PeriksaLabOrderByWithAggregationInput[]
    by: PeriksaLabScalarFieldEnum[] | PeriksaLabScalarFieldEnum
    having?: PeriksaLabScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PeriksaLabCountAggregateInputType | true
    _avg?: PeriksaLabAvgAggregateInputType
    _sum?: PeriksaLabSumAggregateInputType
    _min?: PeriksaLabMinAggregateInputType
    _max?: PeriksaLabMaxAggregateInputType
  }

  export type PeriksaLabGroupByOutputType = {
    no_rawat: string
    nip: string | null
    kd_jenis_prw: string
    tgl_periksa: Date
    jam: Date
    dokter_perujuk: string | null
    bagian_rs: number | null
    bhp: number | null
    tarif_perujuk: number | null
    tarif_tindakan_dokter: number | null
    tarif_tindakan_petugas: number | null
    kso: number | null
    menejemen: number | null
    biaya: number | null
    kd_dokter: string | null
    status: $Enums.StatusPeriksaLab | null
    kategori: $Enums.KategoriPeriksaLab | null
    _count: PeriksaLabCountAggregateOutputType | null
    _avg: PeriksaLabAvgAggregateOutputType | null
    _sum: PeriksaLabSumAggregateOutputType | null
    _min: PeriksaLabMinAggregateOutputType | null
    _max: PeriksaLabMaxAggregateOutputType | null
  }

  type GetPeriksaLabGroupByPayload<T extends PeriksaLabGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PeriksaLabGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PeriksaLabGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PeriksaLabGroupByOutputType[P]>
            : GetScalarType<T[P], PeriksaLabGroupByOutputType[P]>
        }
      >
    >


  export type PeriksaLabSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    no_rawat?: boolean
    nip?: boolean
    kd_jenis_prw?: boolean
    tgl_periksa?: boolean
    jam?: boolean
    dokter_perujuk?: boolean
    bagian_rs?: boolean
    bhp?: boolean
    tarif_perujuk?: boolean
    tarif_tindakan_dokter?: boolean
    tarif_tindakan_petugas?: boolean
    kso?: boolean
    menejemen?: boolean
    biaya?: boolean
    kd_dokter?: boolean
    status?: boolean
    kategori?: boolean
  }, ExtArgs["result"]["periksaLab"]>



  export type PeriksaLabSelectScalar = {
    no_rawat?: boolean
    nip?: boolean
    kd_jenis_prw?: boolean
    tgl_periksa?: boolean
    jam?: boolean
    dokter_perujuk?: boolean
    bagian_rs?: boolean
    bhp?: boolean
    tarif_perujuk?: boolean
    tarif_tindakan_dokter?: boolean
    tarif_tindakan_petugas?: boolean
    kso?: boolean
    menejemen?: boolean
    biaya?: boolean
    kd_dokter?: boolean
    status?: boolean
    kategori?: boolean
  }

  export type PeriksaLabOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"no_rawat" | "nip" | "kd_jenis_prw" | "tgl_periksa" | "jam" | "dokter_perujuk" | "bagian_rs" | "bhp" | "tarif_perujuk" | "tarif_tindakan_dokter" | "tarif_tindakan_petugas" | "kso" | "menejemen" | "biaya" | "kd_dokter" | "status" | "kategori", ExtArgs["result"]["periksaLab"]>

  export type $PeriksaLabPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PeriksaLab"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      no_rawat: string
      nip: string | null
      kd_jenis_prw: string
      tgl_periksa: Date
      jam: Date
      dokter_perujuk: string | null
      bagian_rs: number | null
      bhp: number | null
      tarif_perujuk: number | null
      tarif_tindakan_dokter: number | null
      tarif_tindakan_petugas: number | null
      kso: number | null
      menejemen: number | null
      biaya: number | null
      kd_dokter: string | null
      status: $Enums.StatusPeriksaLab | null
      kategori: $Enums.KategoriPeriksaLab | null
    }, ExtArgs["result"]["periksaLab"]>
    composites: {}
  }

  type PeriksaLabGetPayload<S extends boolean | null | undefined | PeriksaLabDefaultArgs> = $Result.GetResult<Prisma.$PeriksaLabPayload, S>

  type PeriksaLabCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PeriksaLabFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PeriksaLabCountAggregateInputType | true
    }

  export interface PeriksaLabDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PeriksaLab'], meta: { name: 'PeriksaLab' } }
    /**
     * Find zero or one PeriksaLab that matches the filter.
     * @param {PeriksaLabFindUniqueArgs} args - Arguments to find a PeriksaLab
     * @example
     * // Get one PeriksaLab
     * const periksaLab = await prisma.periksaLab.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PeriksaLabFindUniqueArgs>(args: SelectSubset<T, PeriksaLabFindUniqueArgs<ExtArgs>>): Prisma__PeriksaLabClient<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PeriksaLab that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PeriksaLabFindUniqueOrThrowArgs} args - Arguments to find a PeriksaLab
     * @example
     * // Get one PeriksaLab
     * const periksaLab = await prisma.periksaLab.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PeriksaLabFindUniqueOrThrowArgs>(args: SelectSubset<T, PeriksaLabFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PeriksaLabClient<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PeriksaLab that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriksaLabFindFirstArgs} args - Arguments to find a PeriksaLab
     * @example
     * // Get one PeriksaLab
     * const periksaLab = await prisma.periksaLab.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PeriksaLabFindFirstArgs>(args?: SelectSubset<T, PeriksaLabFindFirstArgs<ExtArgs>>): Prisma__PeriksaLabClient<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PeriksaLab that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriksaLabFindFirstOrThrowArgs} args - Arguments to find a PeriksaLab
     * @example
     * // Get one PeriksaLab
     * const periksaLab = await prisma.periksaLab.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PeriksaLabFindFirstOrThrowArgs>(args?: SelectSubset<T, PeriksaLabFindFirstOrThrowArgs<ExtArgs>>): Prisma__PeriksaLabClient<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PeriksaLabs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriksaLabFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PeriksaLabs
     * const periksaLabs = await prisma.periksaLab.findMany()
     * 
     * // Get first 10 PeriksaLabs
     * const periksaLabs = await prisma.periksaLab.findMany({ take: 10 })
     * 
     * // Only select the `no_rawat`
     * const periksaLabWithNo_rawatOnly = await prisma.periksaLab.findMany({ select: { no_rawat: true } })
     * 
     */
    findMany<T extends PeriksaLabFindManyArgs>(args?: SelectSubset<T, PeriksaLabFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PeriksaLab.
     * @param {PeriksaLabCreateArgs} args - Arguments to create a PeriksaLab.
     * @example
     * // Create one PeriksaLab
     * const PeriksaLab = await prisma.periksaLab.create({
     *   data: {
     *     // ... data to create a PeriksaLab
     *   }
     * })
     * 
     */
    create<T extends PeriksaLabCreateArgs>(args: SelectSubset<T, PeriksaLabCreateArgs<ExtArgs>>): Prisma__PeriksaLabClient<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PeriksaLabs.
     * @param {PeriksaLabCreateManyArgs} args - Arguments to create many PeriksaLabs.
     * @example
     * // Create many PeriksaLabs
     * const periksaLab = await prisma.periksaLab.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PeriksaLabCreateManyArgs>(args?: SelectSubset<T, PeriksaLabCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PeriksaLab.
     * @param {PeriksaLabDeleteArgs} args - Arguments to delete one PeriksaLab.
     * @example
     * // Delete one PeriksaLab
     * const PeriksaLab = await prisma.periksaLab.delete({
     *   where: {
     *     // ... filter to delete one PeriksaLab
     *   }
     * })
     * 
     */
    delete<T extends PeriksaLabDeleteArgs>(args: SelectSubset<T, PeriksaLabDeleteArgs<ExtArgs>>): Prisma__PeriksaLabClient<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PeriksaLab.
     * @param {PeriksaLabUpdateArgs} args - Arguments to update one PeriksaLab.
     * @example
     * // Update one PeriksaLab
     * const periksaLab = await prisma.periksaLab.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PeriksaLabUpdateArgs>(args: SelectSubset<T, PeriksaLabUpdateArgs<ExtArgs>>): Prisma__PeriksaLabClient<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PeriksaLabs.
     * @param {PeriksaLabDeleteManyArgs} args - Arguments to filter PeriksaLabs to delete.
     * @example
     * // Delete a few PeriksaLabs
     * const { count } = await prisma.periksaLab.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PeriksaLabDeleteManyArgs>(args?: SelectSubset<T, PeriksaLabDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PeriksaLabs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriksaLabUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PeriksaLabs
     * const periksaLab = await prisma.periksaLab.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PeriksaLabUpdateManyArgs>(args: SelectSubset<T, PeriksaLabUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PeriksaLab.
     * @param {PeriksaLabUpsertArgs} args - Arguments to update or create a PeriksaLab.
     * @example
     * // Update or create a PeriksaLab
     * const periksaLab = await prisma.periksaLab.upsert({
     *   create: {
     *     // ... data to create a PeriksaLab
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PeriksaLab we want to update
     *   }
     * })
     */
    upsert<T extends PeriksaLabUpsertArgs>(args: SelectSubset<T, PeriksaLabUpsertArgs<ExtArgs>>): Prisma__PeriksaLabClient<$Result.GetResult<Prisma.$PeriksaLabPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PeriksaLabs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriksaLabCountArgs} args - Arguments to filter PeriksaLabs to count.
     * @example
     * // Count the number of PeriksaLabs
     * const count = await prisma.periksaLab.count({
     *   where: {
     *     // ... the filter for the PeriksaLabs we want to count
     *   }
     * })
    **/
    count<T extends PeriksaLabCountArgs>(
      args?: Subset<T, PeriksaLabCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PeriksaLabCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PeriksaLab.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriksaLabAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PeriksaLabAggregateArgs>(args: Subset<T, PeriksaLabAggregateArgs>): Prisma.PrismaPromise<GetPeriksaLabAggregateType<T>>

    /**
     * Group by PeriksaLab.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PeriksaLabGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PeriksaLabGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PeriksaLabGroupByArgs['orderBy'] }
        : { orderBy?: PeriksaLabGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PeriksaLabGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPeriksaLabGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PeriksaLab model
   */
  readonly fields: PeriksaLabFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PeriksaLab.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PeriksaLabClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PeriksaLab model
   */
  interface PeriksaLabFieldRefs {
    readonly no_rawat: FieldRef<"PeriksaLab", 'String'>
    readonly nip: FieldRef<"PeriksaLab", 'String'>
    readonly kd_jenis_prw: FieldRef<"PeriksaLab", 'String'>
    readonly tgl_periksa: FieldRef<"PeriksaLab", 'DateTime'>
    readonly jam: FieldRef<"PeriksaLab", 'DateTime'>
    readonly dokter_perujuk: FieldRef<"PeriksaLab", 'String'>
    readonly bagian_rs: FieldRef<"PeriksaLab", 'Float'>
    readonly bhp: FieldRef<"PeriksaLab", 'Float'>
    readonly tarif_perujuk: FieldRef<"PeriksaLab", 'Float'>
    readonly tarif_tindakan_dokter: FieldRef<"PeriksaLab", 'Float'>
    readonly tarif_tindakan_petugas: FieldRef<"PeriksaLab", 'Float'>
    readonly kso: FieldRef<"PeriksaLab", 'Float'>
    readonly menejemen: FieldRef<"PeriksaLab", 'Float'>
    readonly biaya: FieldRef<"PeriksaLab", 'Float'>
    readonly kd_dokter: FieldRef<"PeriksaLab", 'String'>
    readonly status: FieldRef<"PeriksaLab", 'StatusPeriksaLab'>
    readonly kategori: FieldRef<"PeriksaLab", 'KategoriPeriksaLab'>
  }
    

  // Custom InputTypes
  /**
   * PeriksaLab findUnique
   */
  export type PeriksaLabFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * Filter, which PeriksaLab to fetch.
     */
    where: PeriksaLabWhereUniqueInput
  }

  /**
   * PeriksaLab findUniqueOrThrow
   */
  export type PeriksaLabFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * Filter, which PeriksaLab to fetch.
     */
    where: PeriksaLabWhereUniqueInput
  }

  /**
   * PeriksaLab findFirst
   */
  export type PeriksaLabFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * Filter, which PeriksaLab to fetch.
     */
    where?: PeriksaLabWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriksaLabs to fetch.
     */
    orderBy?: PeriksaLabOrderByWithRelationInput | PeriksaLabOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PeriksaLabs.
     */
    cursor?: PeriksaLabWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriksaLabs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriksaLabs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PeriksaLabs.
     */
    distinct?: PeriksaLabScalarFieldEnum | PeriksaLabScalarFieldEnum[]
  }

  /**
   * PeriksaLab findFirstOrThrow
   */
  export type PeriksaLabFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * Filter, which PeriksaLab to fetch.
     */
    where?: PeriksaLabWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriksaLabs to fetch.
     */
    orderBy?: PeriksaLabOrderByWithRelationInput | PeriksaLabOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PeriksaLabs.
     */
    cursor?: PeriksaLabWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriksaLabs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriksaLabs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PeriksaLabs.
     */
    distinct?: PeriksaLabScalarFieldEnum | PeriksaLabScalarFieldEnum[]
  }

  /**
   * PeriksaLab findMany
   */
  export type PeriksaLabFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * Filter, which PeriksaLabs to fetch.
     */
    where?: PeriksaLabWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PeriksaLabs to fetch.
     */
    orderBy?: PeriksaLabOrderByWithRelationInput | PeriksaLabOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PeriksaLabs.
     */
    cursor?: PeriksaLabWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PeriksaLabs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PeriksaLabs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PeriksaLabs.
     */
    distinct?: PeriksaLabScalarFieldEnum | PeriksaLabScalarFieldEnum[]
  }

  /**
   * PeriksaLab create
   */
  export type PeriksaLabCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * The data needed to create a PeriksaLab.
     */
    data: XOR<PeriksaLabCreateInput, PeriksaLabUncheckedCreateInput>
  }

  /**
   * PeriksaLab createMany
   */
  export type PeriksaLabCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PeriksaLabs.
     */
    data: PeriksaLabCreateManyInput | PeriksaLabCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PeriksaLab update
   */
  export type PeriksaLabUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * The data needed to update a PeriksaLab.
     */
    data: XOR<PeriksaLabUpdateInput, PeriksaLabUncheckedUpdateInput>
    /**
     * Choose, which PeriksaLab to update.
     */
    where: PeriksaLabWhereUniqueInput
  }

  /**
   * PeriksaLab updateMany
   */
  export type PeriksaLabUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PeriksaLabs.
     */
    data: XOR<PeriksaLabUpdateManyMutationInput, PeriksaLabUncheckedUpdateManyInput>
    /**
     * Filter which PeriksaLabs to update
     */
    where?: PeriksaLabWhereInput
    /**
     * Limit how many PeriksaLabs to update.
     */
    limit?: number
  }

  /**
   * PeriksaLab upsert
   */
  export type PeriksaLabUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * The filter to search for the PeriksaLab to update in case it exists.
     */
    where: PeriksaLabWhereUniqueInput
    /**
     * In case the PeriksaLab found by the `where` argument doesn't exist, create a new PeriksaLab with this data.
     */
    create: XOR<PeriksaLabCreateInput, PeriksaLabUncheckedCreateInput>
    /**
     * In case the PeriksaLab was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PeriksaLabUpdateInput, PeriksaLabUncheckedUpdateInput>
  }

  /**
   * PeriksaLab delete
   */
  export type PeriksaLabDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
    /**
     * Filter which PeriksaLab to delete.
     */
    where: PeriksaLabWhereUniqueInput
  }

  /**
   * PeriksaLab deleteMany
   */
  export type PeriksaLabDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PeriksaLabs to delete
     */
    where?: PeriksaLabWhereInput
    /**
     * Limit how many PeriksaLabs to delete.
     */
    limit?: number
  }

  /**
   * PeriksaLab without action
   */
  export type PeriksaLabDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PeriksaLab
     */
    select?: PeriksaLabSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PeriksaLab
     */
    omit?: PeriksaLabOmit<ExtArgs> | null
  }


  /**
   * Model Petugas
   */

  export type AggregatePetugas = {
    _count: PetugasCountAggregateOutputType | null
    _min: PetugasMinAggregateOutputType | null
    _max: PetugasMaxAggregateOutputType | null
  }

  export type PetugasMinAggregateOutputType = {
    nip: string | null
    nama: string | null
    jk: $Enums.JenisKelamin | null
    tmpLahir: string | null
    tglLahir: Date | null
    golDarah: $Enums.GolDarah | null
    agama: string | null
    sttsNikah: $Enums.StatusNikah | null
    alamat: string | null
    kdJbtn: string | null
    noTelp: string | null
    email: string | null
    status: $Enums.StatusPetugas | null
  }

  export type PetugasMaxAggregateOutputType = {
    nip: string | null
    nama: string | null
    jk: $Enums.JenisKelamin | null
    tmpLahir: string | null
    tglLahir: Date | null
    golDarah: $Enums.GolDarah | null
    agama: string | null
    sttsNikah: $Enums.StatusNikah | null
    alamat: string | null
    kdJbtn: string | null
    noTelp: string | null
    email: string | null
    status: $Enums.StatusPetugas | null
  }

  export type PetugasCountAggregateOutputType = {
    nip: number
    nama: number
    jk: number
    tmpLahir: number
    tglLahir: number
    golDarah: number
    agama: number
    sttsNikah: number
    alamat: number
    kdJbtn: number
    noTelp: number
    email: number
    status: number
    _all: number
  }


  export type PetugasMinAggregateInputType = {
    nip?: true
    nama?: true
    jk?: true
    tmpLahir?: true
    tglLahir?: true
    golDarah?: true
    agama?: true
    sttsNikah?: true
    alamat?: true
    kdJbtn?: true
    noTelp?: true
    email?: true
    status?: true
  }

  export type PetugasMaxAggregateInputType = {
    nip?: true
    nama?: true
    jk?: true
    tmpLahir?: true
    tglLahir?: true
    golDarah?: true
    agama?: true
    sttsNikah?: true
    alamat?: true
    kdJbtn?: true
    noTelp?: true
    email?: true
    status?: true
  }

  export type PetugasCountAggregateInputType = {
    nip?: true
    nama?: true
    jk?: true
    tmpLahir?: true
    tglLahir?: true
    golDarah?: true
    agama?: true
    sttsNikah?: true
    alamat?: true
    kdJbtn?: true
    noTelp?: true
    email?: true
    status?: true
    _all?: true
  }

  export type PetugasAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Petugas to aggregate.
     */
    where?: PetugasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Petugases to fetch.
     */
    orderBy?: PetugasOrderByWithRelationInput | PetugasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PetugasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Petugases from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Petugases.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Petugases
    **/
    _count?: true | PetugasCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PetugasMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PetugasMaxAggregateInputType
  }

  export type GetPetugasAggregateType<T extends PetugasAggregateArgs> = {
        [P in keyof T & keyof AggregatePetugas]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePetugas[P]>
      : GetScalarType<T[P], AggregatePetugas[P]>
  }




  export type PetugasGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PetugasWhereInput
    orderBy?: PetugasOrderByWithAggregationInput | PetugasOrderByWithAggregationInput[]
    by: PetugasScalarFieldEnum[] | PetugasScalarFieldEnum
    having?: PetugasScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PetugasCountAggregateInputType | true
    _min?: PetugasMinAggregateInputType
    _max?: PetugasMaxAggregateInputType
  }

  export type PetugasGroupByOutputType = {
    nip: string
    nama: string
    jk: $Enums.JenisKelamin
    tmpLahir: string | null
    tglLahir: Date | null
    golDarah: $Enums.GolDarah | null
    agama: string | null
    sttsNikah: $Enums.StatusNikah | null
    alamat: string | null
    kdJbtn: string | null
    noTelp: string | null
    email: string | null
    status: $Enums.StatusPetugas | null
    _count: PetugasCountAggregateOutputType | null
    _min: PetugasMinAggregateOutputType | null
    _max: PetugasMaxAggregateOutputType | null
  }

  type GetPetugasGroupByPayload<T extends PetugasGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PetugasGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PetugasGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PetugasGroupByOutputType[P]>
            : GetScalarType<T[P], PetugasGroupByOutputType[P]>
        }
      >
    >


  export type PetugasSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    nip?: boolean
    nama?: boolean
    jk?: boolean
    tmpLahir?: boolean
    tglLahir?: boolean
    golDarah?: boolean
    agama?: boolean
    sttsNikah?: boolean
    alamat?: boolean
    kdJbtn?: boolean
    noTelp?: boolean
    email?: boolean
    status?: boolean
  }, ExtArgs["result"]["petugas"]>



  export type PetugasSelectScalar = {
    nip?: boolean
    nama?: boolean
    jk?: boolean
    tmpLahir?: boolean
    tglLahir?: boolean
    golDarah?: boolean
    agama?: boolean
    sttsNikah?: boolean
    alamat?: boolean
    kdJbtn?: boolean
    noTelp?: boolean
    email?: boolean
    status?: boolean
  }

  export type PetugasOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"nip" | "nama" | "jk" | "tmpLahir" | "tglLahir" | "golDarah" | "agama" | "sttsNikah" | "alamat" | "kdJbtn" | "noTelp" | "email" | "status", ExtArgs["result"]["petugas"]>

  export type $PetugasPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Petugas"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      nip: string
      nama: string
      jk: $Enums.JenisKelamin
      tmpLahir: string | null
      tglLahir: Date | null
      golDarah: $Enums.GolDarah | null
      agama: string | null
      sttsNikah: $Enums.StatusNikah | null
      alamat: string | null
      kdJbtn: string | null
      noTelp: string | null
      email: string | null
      status: $Enums.StatusPetugas | null
    }, ExtArgs["result"]["petugas"]>
    composites: {}
  }

  type PetugasGetPayload<S extends boolean | null | undefined | PetugasDefaultArgs> = $Result.GetResult<Prisma.$PetugasPayload, S>

  type PetugasCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PetugasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PetugasCountAggregateInputType | true
    }

  export interface PetugasDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Petugas'], meta: { name: 'Petugas' } }
    /**
     * Find zero or one Petugas that matches the filter.
     * @param {PetugasFindUniqueArgs} args - Arguments to find a Petugas
     * @example
     * // Get one Petugas
     * const petugas = await prisma.petugas.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PetugasFindUniqueArgs>(args: SelectSubset<T, PetugasFindUniqueArgs<ExtArgs>>): Prisma__PetugasClient<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Petugas that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PetugasFindUniqueOrThrowArgs} args - Arguments to find a Petugas
     * @example
     * // Get one Petugas
     * const petugas = await prisma.petugas.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PetugasFindUniqueOrThrowArgs>(args: SelectSubset<T, PetugasFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PetugasClient<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Petugas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PetugasFindFirstArgs} args - Arguments to find a Petugas
     * @example
     * // Get one Petugas
     * const petugas = await prisma.petugas.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PetugasFindFirstArgs>(args?: SelectSubset<T, PetugasFindFirstArgs<ExtArgs>>): Prisma__PetugasClient<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Petugas that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PetugasFindFirstOrThrowArgs} args - Arguments to find a Petugas
     * @example
     * // Get one Petugas
     * const petugas = await prisma.petugas.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PetugasFindFirstOrThrowArgs>(args?: SelectSubset<T, PetugasFindFirstOrThrowArgs<ExtArgs>>): Prisma__PetugasClient<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Petugases that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PetugasFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Petugases
     * const petugases = await prisma.petugas.findMany()
     * 
     * // Get first 10 Petugases
     * const petugases = await prisma.petugas.findMany({ take: 10 })
     * 
     * // Only select the `nip`
     * const petugasWithNipOnly = await prisma.petugas.findMany({ select: { nip: true } })
     * 
     */
    findMany<T extends PetugasFindManyArgs>(args?: SelectSubset<T, PetugasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Petugas.
     * @param {PetugasCreateArgs} args - Arguments to create a Petugas.
     * @example
     * // Create one Petugas
     * const Petugas = await prisma.petugas.create({
     *   data: {
     *     // ... data to create a Petugas
     *   }
     * })
     * 
     */
    create<T extends PetugasCreateArgs>(args: SelectSubset<T, PetugasCreateArgs<ExtArgs>>): Prisma__PetugasClient<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Petugases.
     * @param {PetugasCreateManyArgs} args - Arguments to create many Petugases.
     * @example
     * // Create many Petugases
     * const petugas = await prisma.petugas.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PetugasCreateManyArgs>(args?: SelectSubset<T, PetugasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Petugas.
     * @param {PetugasDeleteArgs} args - Arguments to delete one Petugas.
     * @example
     * // Delete one Petugas
     * const Petugas = await prisma.petugas.delete({
     *   where: {
     *     // ... filter to delete one Petugas
     *   }
     * })
     * 
     */
    delete<T extends PetugasDeleteArgs>(args: SelectSubset<T, PetugasDeleteArgs<ExtArgs>>): Prisma__PetugasClient<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Petugas.
     * @param {PetugasUpdateArgs} args - Arguments to update one Petugas.
     * @example
     * // Update one Petugas
     * const petugas = await prisma.petugas.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PetugasUpdateArgs>(args: SelectSubset<T, PetugasUpdateArgs<ExtArgs>>): Prisma__PetugasClient<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Petugases.
     * @param {PetugasDeleteManyArgs} args - Arguments to filter Petugases to delete.
     * @example
     * // Delete a few Petugases
     * const { count } = await prisma.petugas.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PetugasDeleteManyArgs>(args?: SelectSubset<T, PetugasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Petugases.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PetugasUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Petugases
     * const petugas = await prisma.petugas.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PetugasUpdateManyArgs>(args: SelectSubset<T, PetugasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Petugas.
     * @param {PetugasUpsertArgs} args - Arguments to update or create a Petugas.
     * @example
     * // Update or create a Petugas
     * const petugas = await prisma.petugas.upsert({
     *   create: {
     *     // ... data to create a Petugas
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Petugas we want to update
     *   }
     * })
     */
    upsert<T extends PetugasUpsertArgs>(args: SelectSubset<T, PetugasUpsertArgs<ExtArgs>>): Prisma__PetugasClient<$Result.GetResult<Prisma.$PetugasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Petugases.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PetugasCountArgs} args - Arguments to filter Petugases to count.
     * @example
     * // Count the number of Petugases
     * const count = await prisma.petugas.count({
     *   where: {
     *     // ... the filter for the Petugases we want to count
     *   }
     * })
    **/
    count<T extends PetugasCountArgs>(
      args?: Subset<T, PetugasCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PetugasCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Petugas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PetugasAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PetugasAggregateArgs>(args: Subset<T, PetugasAggregateArgs>): Prisma.PrismaPromise<GetPetugasAggregateType<T>>

    /**
     * Group by Petugas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PetugasGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PetugasGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PetugasGroupByArgs['orderBy'] }
        : { orderBy?: PetugasGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PetugasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPetugasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Petugas model
   */
  readonly fields: PetugasFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Petugas.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PetugasClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Petugas model
   */
  interface PetugasFieldRefs {
    readonly nip: FieldRef<"Petugas", 'String'>
    readonly nama: FieldRef<"Petugas", 'String'>
    readonly jk: FieldRef<"Petugas", 'JenisKelamin'>
    readonly tmpLahir: FieldRef<"Petugas", 'String'>
    readonly tglLahir: FieldRef<"Petugas", 'DateTime'>
    readonly golDarah: FieldRef<"Petugas", 'GolDarah'>
    readonly agama: FieldRef<"Petugas", 'String'>
    readonly sttsNikah: FieldRef<"Petugas", 'StatusNikah'>
    readonly alamat: FieldRef<"Petugas", 'String'>
    readonly kdJbtn: FieldRef<"Petugas", 'String'>
    readonly noTelp: FieldRef<"Petugas", 'String'>
    readonly email: FieldRef<"Petugas", 'String'>
    readonly status: FieldRef<"Petugas", 'StatusPetugas'>
  }
    

  // Custom InputTypes
  /**
   * Petugas findUnique
   */
  export type PetugasFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * Filter, which Petugas to fetch.
     */
    where: PetugasWhereUniqueInput
  }

  /**
   * Petugas findUniqueOrThrow
   */
  export type PetugasFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * Filter, which Petugas to fetch.
     */
    where: PetugasWhereUniqueInput
  }

  /**
   * Petugas findFirst
   */
  export type PetugasFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * Filter, which Petugas to fetch.
     */
    where?: PetugasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Petugases to fetch.
     */
    orderBy?: PetugasOrderByWithRelationInput | PetugasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Petugases.
     */
    cursor?: PetugasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Petugases from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Petugases.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Petugases.
     */
    distinct?: PetugasScalarFieldEnum | PetugasScalarFieldEnum[]
  }

  /**
   * Petugas findFirstOrThrow
   */
  export type PetugasFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * Filter, which Petugas to fetch.
     */
    where?: PetugasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Petugases to fetch.
     */
    orderBy?: PetugasOrderByWithRelationInput | PetugasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Petugases.
     */
    cursor?: PetugasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Petugases from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Petugases.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Petugases.
     */
    distinct?: PetugasScalarFieldEnum | PetugasScalarFieldEnum[]
  }

  /**
   * Petugas findMany
   */
  export type PetugasFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * Filter, which Petugases to fetch.
     */
    where?: PetugasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Petugases to fetch.
     */
    orderBy?: PetugasOrderByWithRelationInput | PetugasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Petugases.
     */
    cursor?: PetugasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Petugases from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Petugases.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Petugases.
     */
    distinct?: PetugasScalarFieldEnum | PetugasScalarFieldEnum[]
  }

  /**
   * Petugas create
   */
  export type PetugasCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * The data needed to create a Petugas.
     */
    data: XOR<PetugasCreateInput, PetugasUncheckedCreateInput>
  }

  /**
   * Petugas createMany
   */
  export type PetugasCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Petugases.
     */
    data: PetugasCreateManyInput | PetugasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Petugas update
   */
  export type PetugasUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * The data needed to update a Petugas.
     */
    data: XOR<PetugasUpdateInput, PetugasUncheckedUpdateInput>
    /**
     * Choose, which Petugas to update.
     */
    where: PetugasWhereUniqueInput
  }

  /**
   * Petugas updateMany
   */
  export type PetugasUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Petugases.
     */
    data: XOR<PetugasUpdateManyMutationInput, PetugasUncheckedUpdateManyInput>
    /**
     * Filter which Petugases to update
     */
    where?: PetugasWhereInput
    /**
     * Limit how many Petugases to update.
     */
    limit?: number
  }

  /**
   * Petugas upsert
   */
  export type PetugasUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * The filter to search for the Petugas to update in case it exists.
     */
    where: PetugasWhereUniqueInput
    /**
     * In case the Petugas found by the `where` argument doesn't exist, create a new Petugas with this data.
     */
    create: XOR<PetugasCreateInput, PetugasUncheckedCreateInput>
    /**
     * In case the Petugas was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PetugasUpdateInput, PetugasUncheckedUpdateInput>
  }

  /**
   * Petugas delete
   */
  export type PetugasDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
    /**
     * Filter which Petugas to delete.
     */
    where: PetugasWhereUniqueInput
  }

  /**
   * Petugas deleteMany
   */
  export type PetugasDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Petugases to delete
     */
    where?: PetugasWhereInput
    /**
     * Limit how many Petugases to delete.
     */
    limit?: number
  }

  /**
   * Petugas without action
   */
  export type PetugasDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Petugas
     */
    select?: PetugasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Petugas
     */
    omit?: PetugasOmit<ExtArgs> | null
  }


  /**
   * Model Poliklinik
   */

  export type AggregatePoliklinik = {
    _count: PoliklinikCountAggregateOutputType | null
    _avg: PoliklinikAvgAggregateOutputType | null
    _sum: PoliklinikSumAggregateOutputType | null
    _min: PoliklinikMinAggregateOutputType | null
    _max: PoliklinikMaxAggregateOutputType | null
  }

  export type PoliklinikAvgAggregateOutputType = {
    registrasi: number | null
    registrasilama: number | null
  }

  export type PoliklinikSumAggregateOutputType = {
    registrasi: number | null
    registrasilama: number | null
  }

  export type PoliklinikMinAggregateOutputType = {
    kd_poli: string | null
    nm_poli: string | null
    registrasi: number | null
    registrasilama: number | null
    status: $Enums.PoliklinikStatus | null
  }

  export type PoliklinikMaxAggregateOutputType = {
    kd_poli: string | null
    nm_poli: string | null
    registrasi: number | null
    registrasilama: number | null
    status: $Enums.PoliklinikStatus | null
  }

  export type PoliklinikCountAggregateOutputType = {
    kd_poli: number
    nm_poli: number
    registrasi: number
    registrasilama: number
    status: number
    _all: number
  }


  export type PoliklinikAvgAggregateInputType = {
    registrasi?: true
    registrasilama?: true
  }

  export type PoliklinikSumAggregateInputType = {
    registrasi?: true
    registrasilama?: true
  }

  export type PoliklinikMinAggregateInputType = {
    kd_poli?: true
    nm_poli?: true
    registrasi?: true
    registrasilama?: true
    status?: true
  }

  export type PoliklinikMaxAggregateInputType = {
    kd_poli?: true
    nm_poli?: true
    registrasi?: true
    registrasilama?: true
    status?: true
  }

  export type PoliklinikCountAggregateInputType = {
    kd_poli?: true
    nm_poli?: true
    registrasi?: true
    registrasilama?: true
    status?: true
    _all?: true
  }

  export type PoliklinikAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Poliklinik to aggregate.
     */
    where?: PoliklinikWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Polikliniks to fetch.
     */
    orderBy?: PoliklinikOrderByWithRelationInput | PoliklinikOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PoliklinikWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Polikliniks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Polikliniks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Polikliniks
    **/
    _count?: true | PoliklinikCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PoliklinikAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PoliklinikSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PoliklinikMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PoliklinikMaxAggregateInputType
  }

  export type GetPoliklinikAggregateType<T extends PoliklinikAggregateArgs> = {
        [P in keyof T & keyof AggregatePoliklinik]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePoliklinik[P]>
      : GetScalarType<T[P], AggregatePoliklinik[P]>
  }




  export type PoliklinikGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PoliklinikWhereInput
    orderBy?: PoliklinikOrderByWithAggregationInput | PoliklinikOrderByWithAggregationInput[]
    by: PoliklinikScalarFieldEnum[] | PoliklinikScalarFieldEnum
    having?: PoliklinikScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PoliklinikCountAggregateInputType | true
    _avg?: PoliklinikAvgAggregateInputType
    _sum?: PoliklinikSumAggregateInputType
    _min?: PoliklinikMinAggregateInputType
    _max?: PoliklinikMaxAggregateInputType
  }

  export type PoliklinikGroupByOutputType = {
    kd_poli: string
    nm_poli: string
    registrasi: number
    registrasilama: number
    status: $Enums.PoliklinikStatus
    _count: PoliklinikCountAggregateOutputType | null
    _avg: PoliklinikAvgAggregateOutputType | null
    _sum: PoliklinikSumAggregateOutputType | null
    _min: PoliklinikMinAggregateOutputType | null
    _max: PoliklinikMaxAggregateOutputType | null
  }

  type GetPoliklinikGroupByPayload<T extends PoliklinikGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PoliklinikGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PoliklinikGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PoliklinikGroupByOutputType[P]>
            : GetScalarType<T[P], PoliklinikGroupByOutputType[P]>
        }
      >
    >


  export type PoliklinikSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    kd_poli?: boolean
    nm_poli?: boolean
    registrasi?: boolean
    registrasilama?: boolean
    status?: boolean
  }, ExtArgs["result"]["poliklinik"]>



  export type PoliklinikSelectScalar = {
    kd_poli?: boolean
    nm_poli?: boolean
    registrasi?: boolean
    registrasilama?: boolean
    status?: boolean
  }

  export type PoliklinikOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"kd_poli" | "nm_poli" | "registrasi" | "registrasilama" | "status", ExtArgs["result"]["poliklinik"]>

  export type $PoliklinikPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Poliklinik"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      kd_poli: string
      nm_poli: string
      registrasi: number
      registrasilama: number
      status: $Enums.PoliklinikStatus
    }, ExtArgs["result"]["poliklinik"]>
    composites: {}
  }

  type PoliklinikGetPayload<S extends boolean | null | undefined | PoliklinikDefaultArgs> = $Result.GetResult<Prisma.$PoliklinikPayload, S>

  type PoliklinikCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PoliklinikFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PoliklinikCountAggregateInputType | true
    }

  export interface PoliklinikDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Poliklinik'], meta: { name: 'Poliklinik' } }
    /**
     * Find zero or one Poliklinik that matches the filter.
     * @param {PoliklinikFindUniqueArgs} args - Arguments to find a Poliklinik
     * @example
     * // Get one Poliklinik
     * const poliklinik = await prisma.poliklinik.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PoliklinikFindUniqueArgs>(args: SelectSubset<T, PoliklinikFindUniqueArgs<ExtArgs>>): Prisma__PoliklinikClient<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Poliklinik that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PoliklinikFindUniqueOrThrowArgs} args - Arguments to find a Poliklinik
     * @example
     * // Get one Poliklinik
     * const poliklinik = await prisma.poliklinik.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PoliklinikFindUniqueOrThrowArgs>(args: SelectSubset<T, PoliklinikFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PoliklinikClient<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Poliklinik that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PoliklinikFindFirstArgs} args - Arguments to find a Poliklinik
     * @example
     * // Get one Poliklinik
     * const poliklinik = await prisma.poliklinik.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PoliklinikFindFirstArgs>(args?: SelectSubset<T, PoliklinikFindFirstArgs<ExtArgs>>): Prisma__PoliklinikClient<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Poliklinik that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PoliklinikFindFirstOrThrowArgs} args - Arguments to find a Poliklinik
     * @example
     * // Get one Poliklinik
     * const poliklinik = await prisma.poliklinik.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PoliklinikFindFirstOrThrowArgs>(args?: SelectSubset<T, PoliklinikFindFirstOrThrowArgs<ExtArgs>>): Prisma__PoliklinikClient<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Polikliniks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PoliklinikFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Polikliniks
     * const polikliniks = await prisma.poliklinik.findMany()
     * 
     * // Get first 10 Polikliniks
     * const polikliniks = await prisma.poliklinik.findMany({ take: 10 })
     * 
     * // Only select the `kd_poli`
     * const poliklinikWithKd_poliOnly = await prisma.poliklinik.findMany({ select: { kd_poli: true } })
     * 
     */
    findMany<T extends PoliklinikFindManyArgs>(args?: SelectSubset<T, PoliklinikFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Poliklinik.
     * @param {PoliklinikCreateArgs} args - Arguments to create a Poliklinik.
     * @example
     * // Create one Poliklinik
     * const Poliklinik = await prisma.poliklinik.create({
     *   data: {
     *     // ... data to create a Poliklinik
     *   }
     * })
     * 
     */
    create<T extends PoliklinikCreateArgs>(args: SelectSubset<T, PoliklinikCreateArgs<ExtArgs>>): Prisma__PoliklinikClient<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Polikliniks.
     * @param {PoliklinikCreateManyArgs} args - Arguments to create many Polikliniks.
     * @example
     * // Create many Polikliniks
     * const poliklinik = await prisma.poliklinik.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PoliklinikCreateManyArgs>(args?: SelectSubset<T, PoliklinikCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Poliklinik.
     * @param {PoliklinikDeleteArgs} args - Arguments to delete one Poliklinik.
     * @example
     * // Delete one Poliklinik
     * const Poliklinik = await prisma.poliklinik.delete({
     *   where: {
     *     // ... filter to delete one Poliklinik
     *   }
     * })
     * 
     */
    delete<T extends PoliklinikDeleteArgs>(args: SelectSubset<T, PoliklinikDeleteArgs<ExtArgs>>): Prisma__PoliklinikClient<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Poliklinik.
     * @param {PoliklinikUpdateArgs} args - Arguments to update one Poliklinik.
     * @example
     * // Update one Poliklinik
     * const poliklinik = await prisma.poliklinik.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PoliklinikUpdateArgs>(args: SelectSubset<T, PoliklinikUpdateArgs<ExtArgs>>): Prisma__PoliklinikClient<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Polikliniks.
     * @param {PoliklinikDeleteManyArgs} args - Arguments to filter Polikliniks to delete.
     * @example
     * // Delete a few Polikliniks
     * const { count } = await prisma.poliklinik.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PoliklinikDeleteManyArgs>(args?: SelectSubset<T, PoliklinikDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Polikliniks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PoliklinikUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Polikliniks
     * const poliklinik = await prisma.poliklinik.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PoliklinikUpdateManyArgs>(args: SelectSubset<T, PoliklinikUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Poliklinik.
     * @param {PoliklinikUpsertArgs} args - Arguments to update or create a Poliklinik.
     * @example
     * // Update or create a Poliklinik
     * const poliklinik = await prisma.poliklinik.upsert({
     *   create: {
     *     // ... data to create a Poliklinik
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Poliklinik we want to update
     *   }
     * })
     */
    upsert<T extends PoliklinikUpsertArgs>(args: SelectSubset<T, PoliklinikUpsertArgs<ExtArgs>>): Prisma__PoliklinikClient<$Result.GetResult<Prisma.$PoliklinikPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Polikliniks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PoliklinikCountArgs} args - Arguments to filter Polikliniks to count.
     * @example
     * // Count the number of Polikliniks
     * const count = await prisma.poliklinik.count({
     *   where: {
     *     // ... the filter for the Polikliniks we want to count
     *   }
     * })
    **/
    count<T extends PoliklinikCountArgs>(
      args?: Subset<T, PoliklinikCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PoliklinikCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Poliklinik.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PoliklinikAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PoliklinikAggregateArgs>(args: Subset<T, PoliklinikAggregateArgs>): Prisma.PrismaPromise<GetPoliklinikAggregateType<T>>

    /**
     * Group by Poliklinik.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PoliklinikGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PoliklinikGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PoliklinikGroupByArgs['orderBy'] }
        : { orderBy?: PoliklinikGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PoliklinikGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPoliklinikGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Poliklinik model
   */
  readonly fields: PoliklinikFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Poliklinik.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PoliklinikClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Poliklinik model
   */
  interface PoliklinikFieldRefs {
    readonly kd_poli: FieldRef<"Poliklinik", 'String'>
    readonly nm_poli: FieldRef<"Poliklinik", 'String'>
    readonly registrasi: FieldRef<"Poliklinik", 'Float'>
    readonly registrasilama: FieldRef<"Poliklinik", 'Float'>
    readonly status: FieldRef<"Poliklinik", 'PoliklinikStatus'>
  }
    

  // Custom InputTypes
  /**
   * Poliklinik findUnique
   */
  export type PoliklinikFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * Filter, which Poliklinik to fetch.
     */
    where: PoliklinikWhereUniqueInput
  }

  /**
   * Poliklinik findUniqueOrThrow
   */
  export type PoliklinikFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * Filter, which Poliklinik to fetch.
     */
    where: PoliklinikWhereUniqueInput
  }

  /**
   * Poliklinik findFirst
   */
  export type PoliklinikFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * Filter, which Poliklinik to fetch.
     */
    where?: PoliklinikWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Polikliniks to fetch.
     */
    orderBy?: PoliklinikOrderByWithRelationInput | PoliklinikOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Polikliniks.
     */
    cursor?: PoliklinikWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Polikliniks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Polikliniks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Polikliniks.
     */
    distinct?: PoliklinikScalarFieldEnum | PoliklinikScalarFieldEnum[]
  }

  /**
   * Poliklinik findFirstOrThrow
   */
  export type PoliklinikFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * Filter, which Poliklinik to fetch.
     */
    where?: PoliklinikWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Polikliniks to fetch.
     */
    orderBy?: PoliklinikOrderByWithRelationInput | PoliklinikOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Polikliniks.
     */
    cursor?: PoliklinikWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Polikliniks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Polikliniks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Polikliniks.
     */
    distinct?: PoliklinikScalarFieldEnum | PoliklinikScalarFieldEnum[]
  }

  /**
   * Poliklinik findMany
   */
  export type PoliklinikFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * Filter, which Polikliniks to fetch.
     */
    where?: PoliklinikWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Polikliniks to fetch.
     */
    orderBy?: PoliklinikOrderByWithRelationInput | PoliklinikOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Polikliniks.
     */
    cursor?: PoliklinikWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Polikliniks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Polikliniks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Polikliniks.
     */
    distinct?: PoliklinikScalarFieldEnum | PoliklinikScalarFieldEnum[]
  }

  /**
   * Poliklinik create
   */
  export type PoliklinikCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * The data needed to create a Poliklinik.
     */
    data: XOR<PoliklinikCreateInput, PoliklinikUncheckedCreateInput>
  }

  /**
   * Poliklinik createMany
   */
  export type PoliklinikCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Polikliniks.
     */
    data: PoliklinikCreateManyInput | PoliklinikCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Poliklinik update
   */
  export type PoliklinikUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * The data needed to update a Poliklinik.
     */
    data: XOR<PoliklinikUpdateInput, PoliklinikUncheckedUpdateInput>
    /**
     * Choose, which Poliklinik to update.
     */
    where: PoliklinikWhereUniqueInput
  }

  /**
   * Poliklinik updateMany
   */
  export type PoliklinikUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Polikliniks.
     */
    data: XOR<PoliklinikUpdateManyMutationInput, PoliklinikUncheckedUpdateManyInput>
    /**
     * Filter which Polikliniks to update
     */
    where?: PoliklinikWhereInput
    /**
     * Limit how many Polikliniks to update.
     */
    limit?: number
  }

  /**
   * Poliklinik upsert
   */
  export type PoliklinikUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * The filter to search for the Poliklinik to update in case it exists.
     */
    where: PoliklinikWhereUniqueInput
    /**
     * In case the Poliklinik found by the `where` argument doesn't exist, create a new Poliklinik with this data.
     */
    create: XOR<PoliklinikCreateInput, PoliklinikUncheckedCreateInput>
    /**
     * In case the Poliklinik was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PoliklinikUpdateInput, PoliklinikUncheckedUpdateInput>
  }

  /**
   * Poliklinik delete
   */
  export type PoliklinikDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
    /**
     * Filter which Poliklinik to delete.
     */
    where: PoliklinikWhereUniqueInput
  }

  /**
   * Poliklinik deleteMany
   */
  export type PoliklinikDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Polikliniks to delete
     */
    where?: PoliklinikWhereInput
    /**
     * Limit how many Polikliniks to delete.
     */
    limit?: number
  }

  /**
   * Poliklinik without action
   */
  export type PoliklinikDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Poliklinik
     */
    select?: PoliklinikSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Poliklinik
     */
    omit?: PoliklinikOmit<ExtArgs> | null
  }


  /**
   * Model RegPeriksa
   */

  export type AggregateRegPeriksa = {
    _count: RegPeriksaCountAggregateOutputType | null
    _avg: RegPeriksaAvgAggregateOutputType | null
    _sum: RegPeriksaSumAggregateOutputType | null
    _min: RegPeriksaMinAggregateOutputType | null
    _max: RegPeriksaMaxAggregateOutputType | null
  }

  export type RegPeriksaAvgAggregateOutputType = {
    biaya_reg: number | null
    umurdaftar: number | null
  }

  export type RegPeriksaSumAggregateOutputType = {
    biaya_reg: number | null
    umurdaftar: number | null
  }

  export type RegPeriksaMinAggregateOutputType = {
    no_reg: string | null
    no_rawat: string | null
    tgl_registrasi: Date | null
    jam_reg: Date | null
    kd_dokter: string | null
    no_rkm_medis: string | null
    kd_poli: string | null
    p_jawab: string | null
    almt_pj: string | null
    hubunganpj: string | null
    biaya_reg: number | null
    stts: $Enums.StatusRegPeriksa | null
    stts_daftar: $Enums.StatusDaftar | null
    status_lanjut: $Enums.StatusLanjut | null
    kd_pj: string | null
    umurdaftar: number | null
    sttsumur: $Enums.StatusUmur | null
    status_bayar: $Enums.StatusBayar | null
    status_poli: $Enums.StatusPoli | null
  }

  export type RegPeriksaMaxAggregateOutputType = {
    no_reg: string | null
    no_rawat: string | null
    tgl_registrasi: Date | null
    jam_reg: Date | null
    kd_dokter: string | null
    no_rkm_medis: string | null
    kd_poli: string | null
    p_jawab: string | null
    almt_pj: string | null
    hubunganpj: string | null
    biaya_reg: number | null
    stts: $Enums.StatusRegPeriksa | null
    stts_daftar: $Enums.StatusDaftar | null
    status_lanjut: $Enums.StatusLanjut | null
    kd_pj: string | null
    umurdaftar: number | null
    sttsumur: $Enums.StatusUmur | null
    status_bayar: $Enums.StatusBayar | null
    status_poli: $Enums.StatusPoli | null
  }

  export type RegPeriksaCountAggregateOutputType = {
    no_reg: number
    no_rawat: number
    tgl_registrasi: number
    jam_reg: number
    kd_dokter: number
    no_rkm_medis: number
    kd_poli: number
    p_jawab: number
    almt_pj: number
    hubunganpj: number
    biaya_reg: number
    stts: number
    stts_daftar: number
    status_lanjut: number
    kd_pj: number
    umurdaftar: number
    sttsumur: number
    status_bayar: number
    status_poli: number
    _all: number
  }


  export type RegPeriksaAvgAggregateInputType = {
    biaya_reg?: true
    umurdaftar?: true
  }

  export type RegPeriksaSumAggregateInputType = {
    biaya_reg?: true
    umurdaftar?: true
  }

  export type RegPeriksaMinAggregateInputType = {
    no_reg?: true
    no_rawat?: true
    tgl_registrasi?: true
    jam_reg?: true
    kd_dokter?: true
    no_rkm_medis?: true
    kd_poli?: true
    p_jawab?: true
    almt_pj?: true
    hubunganpj?: true
    biaya_reg?: true
    stts?: true
    stts_daftar?: true
    status_lanjut?: true
    kd_pj?: true
    umurdaftar?: true
    sttsumur?: true
    status_bayar?: true
    status_poli?: true
  }

  export type RegPeriksaMaxAggregateInputType = {
    no_reg?: true
    no_rawat?: true
    tgl_registrasi?: true
    jam_reg?: true
    kd_dokter?: true
    no_rkm_medis?: true
    kd_poli?: true
    p_jawab?: true
    almt_pj?: true
    hubunganpj?: true
    biaya_reg?: true
    stts?: true
    stts_daftar?: true
    status_lanjut?: true
    kd_pj?: true
    umurdaftar?: true
    sttsumur?: true
    status_bayar?: true
    status_poli?: true
  }

  export type RegPeriksaCountAggregateInputType = {
    no_reg?: true
    no_rawat?: true
    tgl_registrasi?: true
    jam_reg?: true
    kd_dokter?: true
    no_rkm_medis?: true
    kd_poli?: true
    p_jawab?: true
    almt_pj?: true
    hubunganpj?: true
    biaya_reg?: true
    stts?: true
    stts_daftar?: true
    status_lanjut?: true
    kd_pj?: true
    umurdaftar?: true
    sttsumur?: true
    status_bayar?: true
    status_poli?: true
    _all?: true
  }

  export type RegPeriksaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RegPeriksa to aggregate.
     */
    where?: RegPeriksaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RegPeriksas to fetch.
     */
    orderBy?: RegPeriksaOrderByWithRelationInput | RegPeriksaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RegPeriksaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RegPeriksas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RegPeriksas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RegPeriksas
    **/
    _count?: true | RegPeriksaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RegPeriksaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RegPeriksaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RegPeriksaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RegPeriksaMaxAggregateInputType
  }

  export type GetRegPeriksaAggregateType<T extends RegPeriksaAggregateArgs> = {
        [P in keyof T & keyof AggregateRegPeriksa]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRegPeriksa[P]>
      : GetScalarType<T[P], AggregateRegPeriksa[P]>
  }




  export type RegPeriksaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RegPeriksaWhereInput
    orderBy?: RegPeriksaOrderByWithAggregationInput | RegPeriksaOrderByWithAggregationInput[]
    by: RegPeriksaScalarFieldEnum[] | RegPeriksaScalarFieldEnum
    having?: RegPeriksaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RegPeriksaCountAggregateInputType | true
    _avg?: RegPeriksaAvgAggregateInputType
    _sum?: RegPeriksaSumAggregateInputType
    _min?: RegPeriksaMinAggregateInputType
    _max?: RegPeriksaMaxAggregateInputType
  }

  export type RegPeriksaGroupByOutputType = {
    no_reg: string
    no_rawat: string
    tgl_registrasi: Date
    jam_reg: Date
    kd_dokter: string
    no_rkm_medis: string
    kd_poli: string
    p_jawab: string
    almt_pj: string
    hubunganpj: string
    biaya_reg: number
    stts: $Enums.StatusRegPeriksa
    stts_daftar: $Enums.StatusDaftar
    status_lanjut: $Enums.StatusLanjut
    kd_pj: string
    umurdaftar: number
    sttsumur: $Enums.StatusUmur
    status_bayar: $Enums.StatusBayar
    status_poli: $Enums.StatusPoli
    _count: RegPeriksaCountAggregateOutputType | null
    _avg: RegPeriksaAvgAggregateOutputType | null
    _sum: RegPeriksaSumAggregateOutputType | null
    _min: RegPeriksaMinAggregateOutputType | null
    _max: RegPeriksaMaxAggregateOutputType | null
  }

  type GetRegPeriksaGroupByPayload<T extends RegPeriksaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RegPeriksaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RegPeriksaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RegPeriksaGroupByOutputType[P]>
            : GetScalarType<T[P], RegPeriksaGroupByOutputType[P]>
        }
      >
    >


  export type RegPeriksaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    no_reg?: boolean
    no_rawat?: boolean
    tgl_registrasi?: boolean
    jam_reg?: boolean
    kd_dokter?: boolean
    no_rkm_medis?: boolean
    kd_poli?: boolean
    p_jawab?: boolean
    almt_pj?: boolean
    hubunganpj?: boolean
    biaya_reg?: boolean
    stts?: boolean
    stts_daftar?: boolean
    status_lanjut?: boolean
    kd_pj?: boolean
    umurdaftar?: boolean
    sttsumur?: boolean
    status_bayar?: boolean
    status_poli?: boolean
    detailNotaJalan?: boolean | RegPeriksa$detailNotaJalanArgs<ExtArgs>
    detailNotaInap?: boolean | RegPeriksa$detailNotaInapArgs<ExtArgs>
    _count?: boolean | RegPeriksaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["regPeriksa"]>



  export type RegPeriksaSelectScalar = {
    no_reg?: boolean
    no_rawat?: boolean
    tgl_registrasi?: boolean
    jam_reg?: boolean
    kd_dokter?: boolean
    no_rkm_medis?: boolean
    kd_poli?: boolean
    p_jawab?: boolean
    almt_pj?: boolean
    hubunganpj?: boolean
    biaya_reg?: boolean
    stts?: boolean
    stts_daftar?: boolean
    status_lanjut?: boolean
    kd_pj?: boolean
    umurdaftar?: boolean
    sttsumur?: boolean
    status_bayar?: boolean
    status_poli?: boolean
  }

  export type RegPeriksaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"no_reg" | "no_rawat" | "tgl_registrasi" | "jam_reg" | "kd_dokter" | "no_rkm_medis" | "kd_poli" | "p_jawab" | "almt_pj" | "hubunganpj" | "biaya_reg" | "stts" | "stts_daftar" | "status_lanjut" | "kd_pj" | "umurdaftar" | "sttsumur" | "status_bayar" | "status_poli", ExtArgs["result"]["regPeriksa"]>
  export type RegPeriksaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    detailNotaJalan?: boolean | RegPeriksa$detailNotaJalanArgs<ExtArgs>
    detailNotaInap?: boolean | RegPeriksa$detailNotaInapArgs<ExtArgs>
    _count?: boolean | RegPeriksaCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $RegPeriksaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RegPeriksa"
    objects: {
      detailNotaJalan: Prisma.$DetailNotaJalanPayload<ExtArgs>[]
      detailNotaInap: Prisma.$DetailNotaInapPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      no_reg: string
      no_rawat: string
      tgl_registrasi: Date
      jam_reg: Date
      kd_dokter: string
      no_rkm_medis: string
      kd_poli: string
      p_jawab: string
      almt_pj: string
      hubunganpj: string
      biaya_reg: number
      stts: $Enums.StatusRegPeriksa
      stts_daftar: $Enums.StatusDaftar
      status_lanjut: $Enums.StatusLanjut
      kd_pj: string
      umurdaftar: number
      sttsumur: $Enums.StatusUmur
      status_bayar: $Enums.StatusBayar
      status_poli: $Enums.StatusPoli
    }, ExtArgs["result"]["regPeriksa"]>
    composites: {}
  }

  type RegPeriksaGetPayload<S extends boolean | null | undefined | RegPeriksaDefaultArgs> = $Result.GetResult<Prisma.$RegPeriksaPayload, S>

  type RegPeriksaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RegPeriksaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RegPeriksaCountAggregateInputType | true
    }

  export interface RegPeriksaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RegPeriksa'], meta: { name: 'RegPeriksa' } }
    /**
     * Find zero or one RegPeriksa that matches the filter.
     * @param {RegPeriksaFindUniqueArgs} args - Arguments to find a RegPeriksa
     * @example
     * // Get one RegPeriksa
     * const regPeriksa = await prisma.regPeriksa.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RegPeriksaFindUniqueArgs>(args: SelectSubset<T, RegPeriksaFindUniqueArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RegPeriksa that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RegPeriksaFindUniqueOrThrowArgs} args - Arguments to find a RegPeriksa
     * @example
     * // Get one RegPeriksa
     * const regPeriksa = await prisma.regPeriksa.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RegPeriksaFindUniqueOrThrowArgs>(args: SelectSubset<T, RegPeriksaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RegPeriksa that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegPeriksaFindFirstArgs} args - Arguments to find a RegPeriksa
     * @example
     * // Get one RegPeriksa
     * const regPeriksa = await prisma.regPeriksa.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RegPeriksaFindFirstArgs>(args?: SelectSubset<T, RegPeriksaFindFirstArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RegPeriksa that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegPeriksaFindFirstOrThrowArgs} args - Arguments to find a RegPeriksa
     * @example
     * // Get one RegPeriksa
     * const regPeriksa = await prisma.regPeriksa.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RegPeriksaFindFirstOrThrowArgs>(args?: SelectSubset<T, RegPeriksaFindFirstOrThrowArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RegPeriksas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegPeriksaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RegPeriksas
     * const regPeriksas = await prisma.regPeriksa.findMany()
     * 
     * // Get first 10 RegPeriksas
     * const regPeriksas = await prisma.regPeriksa.findMany({ take: 10 })
     * 
     * // Only select the `no_reg`
     * const regPeriksaWithNo_regOnly = await prisma.regPeriksa.findMany({ select: { no_reg: true } })
     * 
     */
    findMany<T extends RegPeriksaFindManyArgs>(args?: SelectSubset<T, RegPeriksaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RegPeriksa.
     * @param {RegPeriksaCreateArgs} args - Arguments to create a RegPeriksa.
     * @example
     * // Create one RegPeriksa
     * const RegPeriksa = await prisma.regPeriksa.create({
     *   data: {
     *     // ... data to create a RegPeriksa
     *   }
     * })
     * 
     */
    create<T extends RegPeriksaCreateArgs>(args: SelectSubset<T, RegPeriksaCreateArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RegPeriksas.
     * @param {RegPeriksaCreateManyArgs} args - Arguments to create many RegPeriksas.
     * @example
     * // Create many RegPeriksas
     * const regPeriksa = await prisma.regPeriksa.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RegPeriksaCreateManyArgs>(args?: SelectSubset<T, RegPeriksaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a RegPeriksa.
     * @param {RegPeriksaDeleteArgs} args - Arguments to delete one RegPeriksa.
     * @example
     * // Delete one RegPeriksa
     * const RegPeriksa = await prisma.regPeriksa.delete({
     *   where: {
     *     // ... filter to delete one RegPeriksa
     *   }
     * })
     * 
     */
    delete<T extends RegPeriksaDeleteArgs>(args: SelectSubset<T, RegPeriksaDeleteArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RegPeriksa.
     * @param {RegPeriksaUpdateArgs} args - Arguments to update one RegPeriksa.
     * @example
     * // Update one RegPeriksa
     * const regPeriksa = await prisma.regPeriksa.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RegPeriksaUpdateArgs>(args: SelectSubset<T, RegPeriksaUpdateArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RegPeriksas.
     * @param {RegPeriksaDeleteManyArgs} args - Arguments to filter RegPeriksas to delete.
     * @example
     * // Delete a few RegPeriksas
     * const { count } = await prisma.regPeriksa.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RegPeriksaDeleteManyArgs>(args?: SelectSubset<T, RegPeriksaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RegPeriksas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegPeriksaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RegPeriksas
     * const regPeriksa = await prisma.regPeriksa.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RegPeriksaUpdateManyArgs>(args: SelectSubset<T, RegPeriksaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RegPeriksa.
     * @param {RegPeriksaUpsertArgs} args - Arguments to update or create a RegPeriksa.
     * @example
     * // Update or create a RegPeriksa
     * const regPeriksa = await prisma.regPeriksa.upsert({
     *   create: {
     *     // ... data to create a RegPeriksa
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RegPeriksa we want to update
     *   }
     * })
     */
    upsert<T extends RegPeriksaUpsertArgs>(args: SelectSubset<T, RegPeriksaUpsertArgs<ExtArgs>>): Prisma__RegPeriksaClient<$Result.GetResult<Prisma.$RegPeriksaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RegPeriksas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegPeriksaCountArgs} args - Arguments to filter RegPeriksas to count.
     * @example
     * // Count the number of RegPeriksas
     * const count = await prisma.regPeriksa.count({
     *   where: {
     *     // ... the filter for the RegPeriksas we want to count
     *   }
     * })
    **/
    count<T extends RegPeriksaCountArgs>(
      args?: Subset<T, RegPeriksaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RegPeriksaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RegPeriksa.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegPeriksaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RegPeriksaAggregateArgs>(args: Subset<T, RegPeriksaAggregateArgs>): Prisma.PrismaPromise<GetRegPeriksaAggregateType<T>>

    /**
     * Group by RegPeriksa.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegPeriksaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RegPeriksaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RegPeriksaGroupByArgs['orderBy'] }
        : { orderBy?: RegPeriksaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RegPeriksaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRegPeriksaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RegPeriksa model
   */
  readonly fields: RegPeriksaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RegPeriksa.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RegPeriksaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    detailNotaJalan<T extends RegPeriksa$detailNotaJalanArgs<ExtArgs> = {}>(args?: Subset<T, RegPeriksa$detailNotaJalanArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DetailNotaJalanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    detailNotaInap<T extends RegPeriksa$detailNotaInapArgs<ExtArgs> = {}>(args?: Subset<T, RegPeriksa$detailNotaInapArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DetailNotaInapPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RegPeriksa model
   */
  interface RegPeriksaFieldRefs {
    readonly no_reg: FieldRef<"RegPeriksa", 'String'>
    readonly no_rawat: FieldRef<"RegPeriksa", 'String'>
    readonly tgl_registrasi: FieldRef<"RegPeriksa", 'DateTime'>
    readonly jam_reg: FieldRef<"RegPeriksa", 'DateTime'>
    readonly kd_dokter: FieldRef<"RegPeriksa", 'String'>
    readonly no_rkm_medis: FieldRef<"RegPeriksa", 'String'>
    readonly kd_poli: FieldRef<"RegPeriksa", 'String'>
    readonly p_jawab: FieldRef<"RegPeriksa", 'String'>
    readonly almt_pj: FieldRef<"RegPeriksa", 'String'>
    readonly hubunganpj: FieldRef<"RegPeriksa", 'String'>
    readonly biaya_reg: FieldRef<"RegPeriksa", 'Float'>
    readonly stts: FieldRef<"RegPeriksa", 'StatusRegPeriksa'>
    readonly stts_daftar: FieldRef<"RegPeriksa", 'StatusDaftar'>
    readonly status_lanjut: FieldRef<"RegPeriksa", 'StatusLanjut'>
    readonly kd_pj: FieldRef<"RegPeriksa", 'String'>
    readonly umurdaftar: FieldRef<"RegPeriksa", 'Int'>
    readonly sttsumur: FieldRef<"RegPeriksa", 'StatusUmur'>
    readonly status_bayar: FieldRef<"RegPeriksa", 'StatusBayar'>
    readonly status_poli: FieldRef<"RegPeriksa", 'StatusPoli'>
  }
    

  // Custom InputTypes
  /**
   * RegPeriksa findUnique
   */
  export type RegPeriksaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * Filter, which RegPeriksa to fetch.
     */
    where: RegPeriksaWhereUniqueInput
  }

  /**
   * RegPeriksa findUniqueOrThrow
   */
  export type RegPeriksaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * Filter, which RegPeriksa to fetch.
     */
    where: RegPeriksaWhereUniqueInput
  }

  /**
   * RegPeriksa findFirst
   */
  export type RegPeriksaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * Filter, which RegPeriksa to fetch.
     */
    where?: RegPeriksaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RegPeriksas to fetch.
     */
    orderBy?: RegPeriksaOrderByWithRelationInput | RegPeriksaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RegPeriksas.
     */
    cursor?: RegPeriksaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RegPeriksas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RegPeriksas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RegPeriksas.
     */
    distinct?: RegPeriksaScalarFieldEnum | RegPeriksaScalarFieldEnum[]
  }

  /**
   * RegPeriksa findFirstOrThrow
   */
  export type RegPeriksaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * Filter, which RegPeriksa to fetch.
     */
    where?: RegPeriksaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RegPeriksas to fetch.
     */
    orderBy?: RegPeriksaOrderByWithRelationInput | RegPeriksaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RegPeriksas.
     */
    cursor?: RegPeriksaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RegPeriksas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RegPeriksas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RegPeriksas.
     */
    distinct?: RegPeriksaScalarFieldEnum | RegPeriksaScalarFieldEnum[]
  }

  /**
   * RegPeriksa findMany
   */
  export type RegPeriksaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * Filter, which RegPeriksas to fetch.
     */
    where?: RegPeriksaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RegPeriksas to fetch.
     */
    orderBy?: RegPeriksaOrderByWithRelationInput | RegPeriksaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RegPeriksas.
     */
    cursor?: RegPeriksaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RegPeriksas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RegPeriksas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RegPeriksas.
     */
    distinct?: RegPeriksaScalarFieldEnum | RegPeriksaScalarFieldEnum[]
  }

  /**
   * RegPeriksa create
   */
  export type RegPeriksaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * The data needed to create a RegPeriksa.
     */
    data: XOR<RegPeriksaCreateInput, RegPeriksaUncheckedCreateInput>
  }

  /**
   * RegPeriksa createMany
   */
  export type RegPeriksaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RegPeriksas.
     */
    data: RegPeriksaCreateManyInput | RegPeriksaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RegPeriksa update
   */
  export type RegPeriksaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * The data needed to update a RegPeriksa.
     */
    data: XOR<RegPeriksaUpdateInput, RegPeriksaUncheckedUpdateInput>
    /**
     * Choose, which RegPeriksa to update.
     */
    where: RegPeriksaWhereUniqueInput
  }

  /**
   * RegPeriksa updateMany
   */
  export type RegPeriksaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RegPeriksas.
     */
    data: XOR<RegPeriksaUpdateManyMutationInput, RegPeriksaUncheckedUpdateManyInput>
    /**
     * Filter which RegPeriksas to update
     */
    where?: RegPeriksaWhereInput
    /**
     * Limit how many RegPeriksas to update.
     */
    limit?: number
  }

  /**
   * RegPeriksa upsert
   */
  export type RegPeriksaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * The filter to search for the RegPeriksa to update in case it exists.
     */
    where: RegPeriksaWhereUniqueInput
    /**
     * In case the RegPeriksa found by the `where` argument doesn't exist, create a new RegPeriksa with this data.
     */
    create: XOR<RegPeriksaCreateInput, RegPeriksaUncheckedCreateInput>
    /**
     * In case the RegPeriksa was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RegPeriksaUpdateInput, RegPeriksaUncheckedUpdateInput>
  }

  /**
   * RegPeriksa delete
   */
  export type RegPeriksaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
    /**
     * Filter which RegPeriksa to delete.
     */
    where: RegPeriksaWhereUniqueInput
  }

  /**
   * RegPeriksa deleteMany
   */
  export type RegPeriksaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RegPeriksas to delete
     */
    where?: RegPeriksaWhereInput
    /**
     * Limit how many RegPeriksas to delete.
     */
    limit?: number
  }

  /**
   * RegPeriksa.detailNotaJalan
   */
  export type RegPeriksa$detailNotaJalanArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaJalan
     */
    select?: DetailNotaJalanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaJalan
     */
    omit?: DetailNotaJalanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaJalanInclude<ExtArgs> | null
    where?: DetailNotaJalanWhereInput
    orderBy?: DetailNotaJalanOrderByWithRelationInput | DetailNotaJalanOrderByWithRelationInput[]
    cursor?: DetailNotaJalanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DetailNotaJalanScalarFieldEnum | DetailNotaJalanScalarFieldEnum[]
  }

  /**
   * RegPeriksa.detailNotaInap
   */
  export type RegPeriksa$detailNotaInapArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DetailNotaInap
     */
    select?: DetailNotaInapSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DetailNotaInap
     */
    omit?: DetailNotaInapOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DetailNotaInapInclude<ExtArgs> | null
    where?: DetailNotaInapWhereInput
    orderBy?: DetailNotaInapOrderByWithRelationInput | DetailNotaInapOrderByWithRelationInput[]
    cursor?: DetailNotaInapWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DetailNotaInapScalarFieldEnum | DetailNotaInapScalarFieldEnum[]
  }

  /**
   * RegPeriksa without action
   */
  export type RegPeriksaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegPeriksa
     */
    select?: RegPeriksaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RegPeriksa
     */
    omit?: RegPeriksaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RegPeriksaInclude<ExtArgs> | null
  }


  /**
   * Model ResepObat
   */

  export type AggregateResepObat = {
    _count: ResepObatCountAggregateOutputType | null
    _min: ResepObatMinAggregateOutputType | null
    _max: ResepObatMaxAggregateOutputType | null
  }

  export type ResepObatMinAggregateOutputType = {
    no_resep: string | null
    tgl_perawatan: Date | null
    jam: Date | null
    no_rawat: string | null
    kd_dokter: string | null
    tgl_peresepan: Date | null
    jam_peresepan: Date | null
    status: $Enums.StatusResepObat | null
    tgl_penyerahan: Date | null
    jam_penyerahan: Date | null
  }

  export type ResepObatMaxAggregateOutputType = {
    no_resep: string | null
    tgl_perawatan: Date | null
    jam: Date | null
    no_rawat: string | null
    kd_dokter: string | null
    tgl_peresepan: Date | null
    jam_peresepan: Date | null
    status: $Enums.StatusResepObat | null
    tgl_penyerahan: Date | null
    jam_penyerahan: Date | null
  }

  export type ResepObatCountAggregateOutputType = {
    no_resep: number
    tgl_perawatan: number
    jam: number
    no_rawat: number
    kd_dokter: number
    tgl_peresepan: number
    jam_peresepan: number
    status: number
    tgl_penyerahan: number
    jam_penyerahan: number
    _all: number
  }


  export type ResepObatMinAggregateInputType = {
    no_resep?: true
    tgl_perawatan?: true
    jam?: true
    no_rawat?: true
    kd_dokter?: true
    tgl_peresepan?: true
    jam_peresepan?: true
    status?: true
    tgl_penyerahan?: true
    jam_penyerahan?: true
  }

  export type ResepObatMaxAggregateInputType = {
    no_resep?: true
    tgl_perawatan?: true
    jam?: true
    no_rawat?: true
    kd_dokter?: true
    tgl_peresepan?: true
    jam_peresepan?: true
    status?: true
    tgl_penyerahan?: true
    jam_penyerahan?: true
  }

  export type ResepObatCountAggregateInputType = {
    no_resep?: true
    tgl_perawatan?: true
    jam?: true
    no_rawat?: true
    kd_dokter?: true
    tgl_peresepan?: true
    jam_peresepan?: true
    status?: true
    tgl_penyerahan?: true
    jam_penyerahan?: true
    _all?: true
  }

  export type ResepObatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResepObat to aggregate.
     */
    where?: ResepObatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResepObats to fetch.
     */
    orderBy?: ResepObatOrderByWithRelationInput | ResepObatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResepObatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResepObats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResepObats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ResepObats
    **/
    _count?: true | ResepObatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResepObatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResepObatMaxAggregateInputType
  }

  export type GetResepObatAggregateType<T extends ResepObatAggregateArgs> = {
        [P in keyof T & keyof AggregateResepObat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResepObat[P]>
      : GetScalarType<T[P], AggregateResepObat[P]>
  }




  export type ResepObatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResepObatWhereInput
    orderBy?: ResepObatOrderByWithAggregationInput | ResepObatOrderByWithAggregationInput[]
    by: ResepObatScalarFieldEnum[] | ResepObatScalarFieldEnum
    having?: ResepObatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResepObatCountAggregateInputType | true
    _min?: ResepObatMinAggregateInputType
    _max?: ResepObatMaxAggregateInputType
  }

  export type ResepObatGroupByOutputType = {
    no_resep: string
    tgl_perawatan: Date
    jam: Date
    no_rawat: string
    kd_dokter: string
    tgl_peresepan: Date
    jam_peresepan: Date
    status: $Enums.StatusResepObat
    tgl_penyerahan: Date
    jam_penyerahan: Date
    _count: ResepObatCountAggregateOutputType | null
    _min: ResepObatMinAggregateOutputType | null
    _max: ResepObatMaxAggregateOutputType | null
  }

  type GetResepObatGroupByPayload<T extends ResepObatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResepObatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResepObatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResepObatGroupByOutputType[P]>
            : GetScalarType<T[P], ResepObatGroupByOutputType[P]>
        }
      >
    >


  export type ResepObatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    no_resep?: boolean
    tgl_perawatan?: boolean
    jam?: boolean
    no_rawat?: boolean
    kd_dokter?: boolean
    tgl_peresepan?: boolean
    jam_peresepan?: boolean
    status?: boolean
    tgl_penyerahan?: boolean
    jam_penyerahan?: boolean
  }, ExtArgs["result"]["resepObat"]>



  export type ResepObatSelectScalar = {
    no_resep?: boolean
    tgl_perawatan?: boolean
    jam?: boolean
    no_rawat?: boolean
    kd_dokter?: boolean
    tgl_peresepan?: boolean
    jam_peresepan?: boolean
    status?: boolean
    tgl_penyerahan?: boolean
    jam_penyerahan?: boolean
  }

  export type ResepObatOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"no_resep" | "tgl_perawatan" | "jam" | "no_rawat" | "kd_dokter" | "tgl_peresepan" | "jam_peresepan" | "status" | "tgl_penyerahan" | "jam_penyerahan", ExtArgs["result"]["resepObat"]>

  export type $ResepObatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ResepObat"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      no_resep: string
      tgl_perawatan: Date
      jam: Date
      no_rawat: string
      kd_dokter: string
      tgl_peresepan: Date
      jam_peresepan: Date
      status: $Enums.StatusResepObat
      tgl_penyerahan: Date
      jam_penyerahan: Date
    }, ExtArgs["result"]["resepObat"]>
    composites: {}
  }

  type ResepObatGetPayload<S extends boolean | null | undefined | ResepObatDefaultArgs> = $Result.GetResult<Prisma.$ResepObatPayload, S>

  type ResepObatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResepObatFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResepObatCountAggregateInputType | true
    }

  export interface ResepObatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ResepObat'], meta: { name: 'ResepObat' } }
    /**
     * Find zero or one ResepObat that matches the filter.
     * @param {ResepObatFindUniqueArgs} args - Arguments to find a ResepObat
     * @example
     * // Get one ResepObat
     * const resepObat = await prisma.resepObat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResepObatFindUniqueArgs>(args: SelectSubset<T, ResepObatFindUniqueArgs<ExtArgs>>): Prisma__ResepObatClient<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ResepObat that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResepObatFindUniqueOrThrowArgs} args - Arguments to find a ResepObat
     * @example
     * // Get one ResepObat
     * const resepObat = await prisma.resepObat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResepObatFindUniqueOrThrowArgs>(args: SelectSubset<T, ResepObatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResepObatClient<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResepObat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResepObatFindFirstArgs} args - Arguments to find a ResepObat
     * @example
     * // Get one ResepObat
     * const resepObat = await prisma.resepObat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResepObatFindFirstArgs>(args?: SelectSubset<T, ResepObatFindFirstArgs<ExtArgs>>): Prisma__ResepObatClient<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ResepObat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResepObatFindFirstOrThrowArgs} args - Arguments to find a ResepObat
     * @example
     * // Get one ResepObat
     * const resepObat = await prisma.resepObat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResepObatFindFirstOrThrowArgs>(args?: SelectSubset<T, ResepObatFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResepObatClient<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ResepObats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResepObatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResepObats
     * const resepObats = await prisma.resepObat.findMany()
     * 
     * // Get first 10 ResepObats
     * const resepObats = await prisma.resepObat.findMany({ take: 10 })
     * 
     * // Only select the `no_resep`
     * const resepObatWithNo_resepOnly = await prisma.resepObat.findMany({ select: { no_resep: true } })
     * 
     */
    findMany<T extends ResepObatFindManyArgs>(args?: SelectSubset<T, ResepObatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ResepObat.
     * @param {ResepObatCreateArgs} args - Arguments to create a ResepObat.
     * @example
     * // Create one ResepObat
     * const ResepObat = await prisma.resepObat.create({
     *   data: {
     *     // ... data to create a ResepObat
     *   }
     * })
     * 
     */
    create<T extends ResepObatCreateArgs>(args: SelectSubset<T, ResepObatCreateArgs<ExtArgs>>): Prisma__ResepObatClient<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ResepObats.
     * @param {ResepObatCreateManyArgs} args - Arguments to create many ResepObats.
     * @example
     * // Create many ResepObats
     * const resepObat = await prisma.resepObat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResepObatCreateManyArgs>(args?: SelectSubset<T, ResepObatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ResepObat.
     * @param {ResepObatDeleteArgs} args - Arguments to delete one ResepObat.
     * @example
     * // Delete one ResepObat
     * const ResepObat = await prisma.resepObat.delete({
     *   where: {
     *     // ... filter to delete one ResepObat
     *   }
     * })
     * 
     */
    delete<T extends ResepObatDeleteArgs>(args: SelectSubset<T, ResepObatDeleteArgs<ExtArgs>>): Prisma__ResepObatClient<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ResepObat.
     * @param {ResepObatUpdateArgs} args - Arguments to update one ResepObat.
     * @example
     * // Update one ResepObat
     * const resepObat = await prisma.resepObat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResepObatUpdateArgs>(args: SelectSubset<T, ResepObatUpdateArgs<ExtArgs>>): Prisma__ResepObatClient<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ResepObats.
     * @param {ResepObatDeleteManyArgs} args - Arguments to filter ResepObats to delete.
     * @example
     * // Delete a few ResepObats
     * const { count } = await prisma.resepObat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResepObatDeleteManyArgs>(args?: SelectSubset<T, ResepObatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ResepObats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResepObatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResepObats
     * const resepObat = await prisma.resepObat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResepObatUpdateManyArgs>(args: SelectSubset<T, ResepObatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ResepObat.
     * @param {ResepObatUpsertArgs} args - Arguments to update or create a ResepObat.
     * @example
     * // Update or create a ResepObat
     * const resepObat = await prisma.resepObat.upsert({
     *   create: {
     *     // ... data to create a ResepObat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResepObat we want to update
     *   }
     * })
     */
    upsert<T extends ResepObatUpsertArgs>(args: SelectSubset<T, ResepObatUpsertArgs<ExtArgs>>): Prisma__ResepObatClient<$Result.GetResult<Prisma.$ResepObatPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ResepObats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResepObatCountArgs} args - Arguments to filter ResepObats to count.
     * @example
     * // Count the number of ResepObats
     * const count = await prisma.resepObat.count({
     *   where: {
     *     // ... the filter for the ResepObats we want to count
     *   }
     * })
    **/
    count<T extends ResepObatCountArgs>(
      args?: Subset<T, ResepObatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResepObatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ResepObat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResepObatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResepObatAggregateArgs>(args: Subset<T, ResepObatAggregateArgs>): Prisma.PrismaPromise<GetResepObatAggregateType<T>>

    /**
     * Group by ResepObat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResepObatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResepObatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResepObatGroupByArgs['orderBy'] }
        : { orderBy?: ResepObatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResepObatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResepObatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ResepObat model
   */
  readonly fields: ResepObatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ResepObat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResepObatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ResepObat model
   */
  interface ResepObatFieldRefs {
    readonly no_resep: FieldRef<"ResepObat", 'String'>
    readonly tgl_perawatan: FieldRef<"ResepObat", 'DateTime'>
    readonly jam: FieldRef<"ResepObat", 'DateTime'>
    readonly no_rawat: FieldRef<"ResepObat", 'String'>
    readonly kd_dokter: FieldRef<"ResepObat", 'String'>
    readonly tgl_peresepan: FieldRef<"ResepObat", 'DateTime'>
    readonly jam_peresepan: FieldRef<"ResepObat", 'DateTime'>
    readonly status: FieldRef<"ResepObat", 'StatusResepObat'>
    readonly tgl_penyerahan: FieldRef<"ResepObat", 'DateTime'>
    readonly jam_penyerahan: FieldRef<"ResepObat", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ResepObat findUnique
   */
  export type ResepObatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * Filter, which ResepObat to fetch.
     */
    where: ResepObatWhereUniqueInput
  }

  /**
   * ResepObat findUniqueOrThrow
   */
  export type ResepObatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * Filter, which ResepObat to fetch.
     */
    where: ResepObatWhereUniqueInput
  }

  /**
   * ResepObat findFirst
   */
  export type ResepObatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * Filter, which ResepObat to fetch.
     */
    where?: ResepObatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResepObats to fetch.
     */
    orderBy?: ResepObatOrderByWithRelationInput | ResepObatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResepObats.
     */
    cursor?: ResepObatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResepObats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResepObats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResepObats.
     */
    distinct?: ResepObatScalarFieldEnum | ResepObatScalarFieldEnum[]
  }

  /**
   * ResepObat findFirstOrThrow
   */
  export type ResepObatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * Filter, which ResepObat to fetch.
     */
    where?: ResepObatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResepObats to fetch.
     */
    orderBy?: ResepObatOrderByWithRelationInput | ResepObatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ResepObats.
     */
    cursor?: ResepObatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResepObats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResepObats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResepObats.
     */
    distinct?: ResepObatScalarFieldEnum | ResepObatScalarFieldEnum[]
  }

  /**
   * ResepObat findMany
   */
  export type ResepObatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * Filter, which ResepObats to fetch.
     */
    where?: ResepObatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ResepObats to fetch.
     */
    orderBy?: ResepObatOrderByWithRelationInput | ResepObatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ResepObats.
     */
    cursor?: ResepObatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ResepObats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ResepObats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ResepObats.
     */
    distinct?: ResepObatScalarFieldEnum | ResepObatScalarFieldEnum[]
  }

  /**
   * ResepObat create
   */
  export type ResepObatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * The data needed to create a ResepObat.
     */
    data: XOR<ResepObatCreateInput, ResepObatUncheckedCreateInput>
  }

  /**
   * ResepObat createMany
   */
  export type ResepObatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ResepObats.
     */
    data: ResepObatCreateManyInput | ResepObatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ResepObat update
   */
  export type ResepObatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * The data needed to update a ResepObat.
     */
    data: XOR<ResepObatUpdateInput, ResepObatUncheckedUpdateInput>
    /**
     * Choose, which ResepObat to update.
     */
    where: ResepObatWhereUniqueInput
  }

  /**
   * ResepObat updateMany
   */
  export type ResepObatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ResepObats.
     */
    data: XOR<ResepObatUpdateManyMutationInput, ResepObatUncheckedUpdateManyInput>
    /**
     * Filter which ResepObats to update
     */
    where?: ResepObatWhereInput
    /**
     * Limit how many ResepObats to update.
     */
    limit?: number
  }

  /**
   * ResepObat upsert
   */
  export type ResepObatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * The filter to search for the ResepObat to update in case it exists.
     */
    where: ResepObatWhereUniqueInput
    /**
     * In case the ResepObat found by the `where` argument doesn't exist, create a new ResepObat with this data.
     */
    create: XOR<ResepObatCreateInput, ResepObatUncheckedCreateInput>
    /**
     * In case the ResepObat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResepObatUpdateInput, ResepObatUncheckedUpdateInput>
  }

  /**
   * ResepObat delete
   */
  export type ResepObatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
    /**
     * Filter which ResepObat to delete.
     */
    where: ResepObatWhereUniqueInput
  }

  /**
   * ResepObat deleteMany
   */
  export type ResepObatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ResepObats to delete
     */
    where?: ResepObatWhereInput
    /**
     * Limit how many ResepObats to delete.
     */
    limit?: number
  }

  /**
   * ResepObat without action
   */
  export type ResepObatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ResepObat
     */
    select?: ResepObatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ResepObat
     */
    omit?: ResepObatOmit<ExtArgs> | null
  }


  /**
   * Model RuangOk
   */

  export type AggregateRuangOk = {
    _count: RuangOkCountAggregateOutputType | null
    _min: RuangOkMinAggregateOutputType | null
    _max: RuangOkMaxAggregateOutputType | null
  }

  export type RuangOkMinAggregateOutputType = {
    kd_ruang_ok: string | null
    nm_ruang_ok: string | null
  }

  export type RuangOkMaxAggregateOutputType = {
    kd_ruang_ok: string | null
    nm_ruang_ok: string | null
  }

  export type RuangOkCountAggregateOutputType = {
    kd_ruang_ok: number
    nm_ruang_ok: number
    _all: number
  }


  export type RuangOkMinAggregateInputType = {
    kd_ruang_ok?: true
    nm_ruang_ok?: true
  }

  export type RuangOkMaxAggregateInputType = {
    kd_ruang_ok?: true
    nm_ruang_ok?: true
  }

  export type RuangOkCountAggregateInputType = {
    kd_ruang_ok?: true
    nm_ruang_ok?: true
    _all?: true
  }

  export type RuangOkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RuangOk to aggregate.
     */
    where?: RuangOkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RuangOks to fetch.
     */
    orderBy?: RuangOkOrderByWithRelationInput | RuangOkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RuangOkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RuangOks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RuangOks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RuangOks
    **/
    _count?: true | RuangOkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RuangOkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RuangOkMaxAggregateInputType
  }

  export type GetRuangOkAggregateType<T extends RuangOkAggregateArgs> = {
        [P in keyof T & keyof AggregateRuangOk]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRuangOk[P]>
      : GetScalarType<T[P], AggregateRuangOk[P]>
  }




  export type RuangOkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RuangOkWhereInput
    orderBy?: RuangOkOrderByWithAggregationInput | RuangOkOrderByWithAggregationInput[]
    by: RuangOkScalarFieldEnum[] | RuangOkScalarFieldEnum
    having?: RuangOkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RuangOkCountAggregateInputType | true
    _min?: RuangOkMinAggregateInputType
    _max?: RuangOkMaxAggregateInputType
  }

  export type RuangOkGroupByOutputType = {
    kd_ruang_ok: string
    nm_ruang_ok: string
    _count: RuangOkCountAggregateOutputType | null
    _min: RuangOkMinAggregateOutputType | null
    _max: RuangOkMaxAggregateOutputType | null
  }

  type GetRuangOkGroupByPayload<T extends RuangOkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RuangOkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RuangOkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RuangOkGroupByOutputType[P]>
            : GetScalarType<T[P], RuangOkGroupByOutputType[P]>
        }
      >
    >


  export type RuangOkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    kd_ruang_ok?: boolean
    nm_ruang_ok?: boolean
  }, ExtArgs["result"]["ruangOk"]>



  export type RuangOkSelectScalar = {
    kd_ruang_ok?: boolean
    nm_ruang_ok?: boolean
  }

  export type RuangOkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"kd_ruang_ok" | "nm_ruang_ok", ExtArgs["result"]["ruangOk"]>

  export type $RuangOkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RuangOk"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      kd_ruang_ok: string
      nm_ruang_ok: string
    }, ExtArgs["result"]["ruangOk"]>
    composites: {}
  }

  type RuangOkGetPayload<S extends boolean | null | undefined | RuangOkDefaultArgs> = $Result.GetResult<Prisma.$RuangOkPayload, S>

  type RuangOkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RuangOkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RuangOkCountAggregateInputType | true
    }

  export interface RuangOkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RuangOk'], meta: { name: 'RuangOk' } }
    /**
     * Find zero or one RuangOk that matches the filter.
     * @param {RuangOkFindUniqueArgs} args - Arguments to find a RuangOk
     * @example
     * // Get one RuangOk
     * const ruangOk = await prisma.ruangOk.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RuangOkFindUniqueArgs>(args: SelectSubset<T, RuangOkFindUniqueArgs<ExtArgs>>): Prisma__RuangOkClient<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RuangOk that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RuangOkFindUniqueOrThrowArgs} args - Arguments to find a RuangOk
     * @example
     * // Get one RuangOk
     * const ruangOk = await prisma.ruangOk.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RuangOkFindUniqueOrThrowArgs>(args: SelectSubset<T, RuangOkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RuangOkClient<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RuangOk that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuangOkFindFirstArgs} args - Arguments to find a RuangOk
     * @example
     * // Get one RuangOk
     * const ruangOk = await prisma.ruangOk.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RuangOkFindFirstArgs>(args?: SelectSubset<T, RuangOkFindFirstArgs<ExtArgs>>): Prisma__RuangOkClient<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RuangOk that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuangOkFindFirstOrThrowArgs} args - Arguments to find a RuangOk
     * @example
     * // Get one RuangOk
     * const ruangOk = await prisma.ruangOk.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RuangOkFindFirstOrThrowArgs>(args?: SelectSubset<T, RuangOkFindFirstOrThrowArgs<ExtArgs>>): Prisma__RuangOkClient<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RuangOks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuangOkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RuangOks
     * const ruangOks = await prisma.ruangOk.findMany()
     * 
     * // Get first 10 RuangOks
     * const ruangOks = await prisma.ruangOk.findMany({ take: 10 })
     * 
     * // Only select the `kd_ruang_ok`
     * const ruangOkWithKd_ruang_okOnly = await prisma.ruangOk.findMany({ select: { kd_ruang_ok: true } })
     * 
     */
    findMany<T extends RuangOkFindManyArgs>(args?: SelectSubset<T, RuangOkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RuangOk.
     * @param {RuangOkCreateArgs} args - Arguments to create a RuangOk.
     * @example
     * // Create one RuangOk
     * const RuangOk = await prisma.ruangOk.create({
     *   data: {
     *     // ... data to create a RuangOk
     *   }
     * })
     * 
     */
    create<T extends RuangOkCreateArgs>(args: SelectSubset<T, RuangOkCreateArgs<ExtArgs>>): Prisma__RuangOkClient<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RuangOks.
     * @param {RuangOkCreateManyArgs} args - Arguments to create many RuangOks.
     * @example
     * // Create many RuangOks
     * const ruangOk = await prisma.ruangOk.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RuangOkCreateManyArgs>(args?: SelectSubset<T, RuangOkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a RuangOk.
     * @param {RuangOkDeleteArgs} args - Arguments to delete one RuangOk.
     * @example
     * // Delete one RuangOk
     * const RuangOk = await prisma.ruangOk.delete({
     *   where: {
     *     // ... filter to delete one RuangOk
     *   }
     * })
     * 
     */
    delete<T extends RuangOkDeleteArgs>(args: SelectSubset<T, RuangOkDeleteArgs<ExtArgs>>): Prisma__RuangOkClient<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RuangOk.
     * @param {RuangOkUpdateArgs} args - Arguments to update one RuangOk.
     * @example
     * // Update one RuangOk
     * const ruangOk = await prisma.ruangOk.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RuangOkUpdateArgs>(args: SelectSubset<T, RuangOkUpdateArgs<ExtArgs>>): Prisma__RuangOkClient<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RuangOks.
     * @param {RuangOkDeleteManyArgs} args - Arguments to filter RuangOks to delete.
     * @example
     * // Delete a few RuangOks
     * const { count } = await prisma.ruangOk.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RuangOkDeleteManyArgs>(args?: SelectSubset<T, RuangOkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RuangOks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuangOkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RuangOks
     * const ruangOk = await prisma.ruangOk.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RuangOkUpdateManyArgs>(args: SelectSubset<T, RuangOkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RuangOk.
     * @param {RuangOkUpsertArgs} args - Arguments to update or create a RuangOk.
     * @example
     * // Update or create a RuangOk
     * const ruangOk = await prisma.ruangOk.upsert({
     *   create: {
     *     // ... data to create a RuangOk
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RuangOk we want to update
     *   }
     * })
     */
    upsert<T extends RuangOkUpsertArgs>(args: SelectSubset<T, RuangOkUpsertArgs<ExtArgs>>): Prisma__RuangOkClient<$Result.GetResult<Prisma.$RuangOkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RuangOks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuangOkCountArgs} args - Arguments to filter RuangOks to count.
     * @example
     * // Count the number of RuangOks
     * const count = await prisma.ruangOk.count({
     *   where: {
     *     // ... the filter for the RuangOks we want to count
     *   }
     * })
    **/
    count<T extends RuangOkCountArgs>(
      args?: Subset<T, RuangOkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RuangOkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RuangOk.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuangOkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RuangOkAggregateArgs>(args: Subset<T, RuangOkAggregateArgs>): Prisma.PrismaPromise<GetRuangOkAggregateType<T>>

    /**
     * Group by RuangOk.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuangOkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RuangOkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RuangOkGroupByArgs['orderBy'] }
        : { orderBy?: RuangOkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RuangOkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRuangOkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RuangOk model
   */
  readonly fields: RuangOkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RuangOk.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RuangOkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RuangOk model
   */
  interface RuangOkFieldRefs {
    readonly kd_ruang_ok: FieldRef<"RuangOk", 'String'>
    readonly nm_ruang_ok: FieldRef<"RuangOk", 'String'>
  }
    

  // Custom InputTypes
  /**
   * RuangOk findUnique
   */
  export type RuangOkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * Filter, which RuangOk to fetch.
     */
    where: RuangOkWhereUniqueInput
  }

  /**
   * RuangOk findUniqueOrThrow
   */
  export type RuangOkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * Filter, which RuangOk to fetch.
     */
    where: RuangOkWhereUniqueInput
  }

  /**
   * RuangOk findFirst
   */
  export type RuangOkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * Filter, which RuangOk to fetch.
     */
    where?: RuangOkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RuangOks to fetch.
     */
    orderBy?: RuangOkOrderByWithRelationInput | RuangOkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RuangOks.
     */
    cursor?: RuangOkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RuangOks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RuangOks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RuangOks.
     */
    distinct?: RuangOkScalarFieldEnum | RuangOkScalarFieldEnum[]
  }

  /**
   * RuangOk findFirstOrThrow
   */
  export type RuangOkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * Filter, which RuangOk to fetch.
     */
    where?: RuangOkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RuangOks to fetch.
     */
    orderBy?: RuangOkOrderByWithRelationInput | RuangOkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RuangOks.
     */
    cursor?: RuangOkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RuangOks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RuangOks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RuangOks.
     */
    distinct?: RuangOkScalarFieldEnum | RuangOkScalarFieldEnum[]
  }

  /**
   * RuangOk findMany
   */
  export type RuangOkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * Filter, which RuangOks to fetch.
     */
    where?: RuangOkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RuangOks to fetch.
     */
    orderBy?: RuangOkOrderByWithRelationInput | RuangOkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RuangOks.
     */
    cursor?: RuangOkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RuangOks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RuangOks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RuangOks.
     */
    distinct?: RuangOkScalarFieldEnum | RuangOkScalarFieldEnum[]
  }

  /**
   * RuangOk create
   */
  export type RuangOkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * The data needed to create a RuangOk.
     */
    data: XOR<RuangOkCreateInput, RuangOkUncheckedCreateInput>
  }

  /**
   * RuangOk createMany
   */
  export type RuangOkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RuangOks.
     */
    data: RuangOkCreateManyInput | RuangOkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RuangOk update
   */
  export type RuangOkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * The data needed to update a RuangOk.
     */
    data: XOR<RuangOkUpdateInput, RuangOkUncheckedUpdateInput>
    /**
     * Choose, which RuangOk to update.
     */
    where: RuangOkWhereUniqueInput
  }

  /**
   * RuangOk updateMany
   */
  export type RuangOkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RuangOks.
     */
    data: XOR<RuangOkUpdateManyMutationInput, RuangOkUncheckedUpdateManyInput>
    /**
     * Filter which RuangOks to update
     */
    where?: RuangOkWhereInput
    /**
     * Limit how many RuangOks to update.
     */
    limit?: number
  }

  /**
   * RuangOk upsert
   */
  export type RuangOkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * The filter to search for the RuangOk to update in case it exists.
     */
    where: RuangOkWhereUniqueInput
    /**
     * In case the RuangOk found by the `where` argument doesn't exist, create a new RuangOk with this data.
     */
    create: XOR<RuangOkCreateInput, RuangOkUncheckedCreateInput>
    /**
     * In case the RuangOk was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RuangOkUpdateInput, RuangOkUncheckedUpdateInput>
  }

  /**
   * RuangOk delete
   */
  export type RuangOkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
    /**
     * Filter which RuangOk to delete.
     */
    where: RuangOkWhereUniqueInput
  }

  /**
   * RuangOk deleteMany
   */
  export type RuangOkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RuangOks to delete
     */
    where?: RuangOkWhereInput
    /**
     * Limit how many RuangOks to delete.
     */
    limit?: number
  }

  /**
   * RuangOk without action
   */
  export type RuangOkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuangOk
     */
    select?: RuangOkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuangOk
     */
    omit?: RuangOkOmit<ExtArgs> | null
  }


  /**
   * Model TelaahFarmasi
   */

  export type AggregateTelaahFarmasi = {
    _count: TelaahFarmasiCountAggregateOutputType | null
    _min: TelaahFarmasiMinAggregateOutputType | null
    _max: TelaahFarmasiMaxAggregateOutputType | null
  }

  export type TelaahFarmasiMinAggregateOutputType = {
    no_resep: string | null
    resep_identifikasi_pasien: $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien: string | null
    resep_tepat_obat: $Enums.TelaahStatus | null
    resep_ket_tepat_obat: string | null
    resep_tepat_dosis: $Enums.TelaahStatus | null
    resep_ket_tepat_dosis: string | null
    resep_tepat_cara_pemberian: $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian: string | null
    resep_tepat_waktu_pemberian: $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian: string | null
    resep_ada_tidak_duplikasi_obat: $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat: string | null
    resep_interaksi_obat: $Enums.TelaahStatus | null
    resep_ket_interaksi_obat: string | null
    resep_kontra_indikasi_obat: $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat: string | null
    obat_tepat_pasien: $Enums.TelaahStatus | null
    obat_tepat_obat: $Enums.TelaahStatus | null
    obat_tepat_dosis: $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian: $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian: $Enums.TelaahStatus | null
    nip: string | null
  }

  export type TelaahFarmasiMaxAggregateOutputType = {
    no_resep: string | null
    resep_identifikasi_pasien: $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien: string | null
    resep_tepat_obat: $Enums.TelaahStatus | null
    resep_ket_tepat_obat: string | null
    resep_tepat_dosis: $Enums.TelaahStatus | null
    resep_ket_tepat_dosis: string | null
    resep_tepat_cara_pemberian: $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian: string | null
    resep_tepat_waktu_pemberian: $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian: string | null
    resep_ada_tidak_duplikasi_obat: $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat: string | null
    resep_interaksi_obat: $Enums.TelaahStatus | null
    resep_ket_interaksi_obat: string | null
    resep_kontra_indikasi_obat: $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat: string | null
    obat_tepat_pasien: $Enums.TelaahStatus | null
    obat_tepat_obat: $Enums.TelaahStatus | null
    obat_tepat_dosis: $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian: $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian: $Enums.TelaahStatus | null
    nip: string | null
  }

  export type TelaahFarmasiCountAggregateOutputType = {
    no_resep: number
    resep_identifikasi_pasien: number
    resep_ket_identifikasi_pasien: number
    resep_tepat_obat: number
    resep_ket_tepat_obat: number
    resep_tepat_dosis: number
    resep_ket_tepat_dosis: number
    resep_tepat_cara_pemberian: number
    resep_ket_tepat_cara_pemberian: number
    resep_tepat_waktu_pemberian: number
    resep_ket_tepat_waktu_pemberian: number
    resep_ada_tidak_duplikasi_obat: number
    resep_ket_ada_tidak_duplikasi_obat: number
    resep_interaksi_obat: number
    resep_ket_interaksi_obat: number
    resep_kontra_indikasi_obat: number
    resep_ket_kontra_indikasi_obat: number
    obat_tepat_pasien: number
    obat_tepat_obat: number
    obat_tepat_dosis: number
    obat_tepat_cara_pemberian: number
    obat_tepat_waktu_pemberian: number
    nip: number
    _all: number
  }


  export type TelaahFarmasiMinAggregateInputType = {
    no_resep?: true
    resep_identifikasi_pasien?: true
    resep_ket_identifikasi_pasien?: true
    resep_tepat_obat?: true
    resep_ket_tepat_obat?: true
    resep_tepat_dosis?: true
    resep_ket_tepat_dosis?: true
    resep_tepat_cara_pemberian?: true
    resep_ket_tepat_cara_pemberian?: true
    resep_tepat_waktu_pemberian?: true
    resep_ket_tepat_waktu_pemberian?: true
    resep_ada_tidak_duplikasi_obat?: true
    resep_ket_ada_tidak_duplikasi_obat?: true
    resep_interaksi_obat?: true
    resep_ket_interaksi_obat?: true
    resep_kontra_indikasi_obat?: true
    resep_ket_kontra_indikasi_obat?: true
    obat_tepat_pasien?: true
    obat_tepat_obat?: true
    obat_tepat_dosis?: true
    obat_tepat_cara_pemberian?: true
    obat_tepat_waktu_pemberian?: true
    nip?: true
  }

  export type TelaahFarmasiMaxAggregateInputType = {
    no_resep?: true
    resep_identifikasi_pasien?: true
    resep_ket_identifikasi_pasien?: true
    resep_tepat_obat?: true
    resep_ket_tepat_obat?: true
    resep_tepat_dosis?: true
    resep_ket_tepat_dosis?: true
    resep_tepat_cara_pemberian?: true
    resep_ket_tepat_cara_pemberian?: true
    resep_tepat_waktu_pemberian?: true
    resep_ket_tepat_waktu_pemberian?: true
    resep_ada_tidak_duplikasi_obat?: true
    resep_ket_ada_tidak_duplikasi_obat?: true
    resep_interaksi_obat?: true
    resep_ket_interaksi_obat?: true
    resep_kontra_indikasi_obat?: true
    resep_ket_kontra_indikasi_obat?: true
    obat_tepat_pasien?: true
    obat_tepat_obat?: true
    obat_tepat_dosis?: true
    obat_tepat_cara_pemberian?: true
    obat_tepat_waktu_pemberian?: true
    nip?: true
  }

  export type TelaahFarmasiCountAggregateInputType = {
    no_resep?: true
    resep_identifikasi_pasien?: true
    resep_ket_identifikasi_pasien?: true
    resep_tepat_obat?: true
    resep_ket_tepat_obat?: true
    resep_tepat_dosis?: true
    resep_ket_tepat_dosis?: true
    resep_tepat_cara_pemberian?: true
    resep_ket_tepat_cara_pemberian?: true
    resep_tepat_waktu_pemberian?: true
    resep_ket_tepat_waktu_pemberian?: true
    resep_ada_tidak_duplikasi_obat?: true
    resep_ket_ada_tidak_duplikasi_obat?: true
    resep_interaksi_obat?: true
    resep_ket_interaksi_obat?: true
    resep_kontra_indikasi_obat?: true
    resep_ket_kontra_indikasi_obat?: true
    obat_tepat_pasien?: true
    obat_tepat_obat?: true
    obat_tepat_dosis?: true
    obat_tepat_cara_pemberian?: true
    obat_tepat_waktu_pemberian?: true
    nip?: true
    _all?: true
  }

  export type TelaahFarmasiAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TelaahFarmasi to aggregate.
     */
    where?: TelaahFarmasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TelaahFarmasis to fetch.
     */
    orderBy?: TelaahFarmasiOrderByWithRelationInput | TelaahFarmasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TelaahFarmasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TelaahFarmasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TelaahFarmasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TelaahFarmasis
    **/
    _count?: true | TelaahFarmasiCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TelaahFarmasiMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TelaahFarmasiMaxAggregateInputType
  }

  export type GetTelaahFarmasiAggregateType<T extends TelaahFarmasiAggregateArgs> = {
        [P in keyof T & keyof AggregateTelaahFarmasi]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTelaahFarmasi[P]>
      : GetScalarType<T[P], AggregateTelaahFarmasi[P]>
  }




  export type TelaahFarmasiGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TelaahFarmasiWhereInput
    orderBy?: TelaahFarmasiOrderByWithAggregationInput | TelaahFarmasiOrderByWithAggregationInput[]
    by: TelaahFarmasiScalarFieldEnum[] | TelaahFarmasiScalarFieldEnum
    having?: TelaahFarmasiScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TelaahFarmasiCountAggregateInputType | true
    _min?: TelaahFarmasiMinAggregateInputType
    _max?: TelaahFarmasiMaxAggregateInputType
  }

  export type TelaahFarmasiGroupByOutputType = {
    no_resep: string
    resep_identifikasi_pasien: $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien: string | null
    resep_tepat_obat: $Enums.TelaahStatus | null
    resep_ket_tepat_obat: string | null
    resep_tepat_dosis: $Enums.TelaahStatus | null
    resep_ket_tepat_dosis: string | null
    resep_tepat_cara_pemberian: $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian: string | null
    resep_tepat_waktu_pemberian: $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian: string | null
    resep_ada_tidak_duplikasi_obat: $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat: string | null
    resep_interaksi_obat: $Enums.TelaahStatus | null
    resep_ket_interaksi_obat: string | null
    resep_kontra_indikasi_obat: $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat: string | null
    obat_tepat_pasien: $Enums.TelaahStatus | null
    obat_tepat_obat: $Enums.TelaahStatus | null
    obat_tepat_dosis: $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian: $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian: $Enums.TelaahStatus | null
    nip: string | null
    _count: TelaahFarmasiCountAggregateOutputType | null
    _min: TelaahFarmasiMinAggregateOutputType | null
    _max: TelaahFarmasiMaxAggregateOutputType | null
  }

  type GetTelaahFarmasiGroupByPayload<T extends TelaahFarmasiGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TelaahFarmasiGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TelaahFarmasiGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TelaahFarmasiGroupByOutputType[P]>
            : GetScalarType<T[P], TelaahFarmasiGroupByOutputType[P]>
        }
      >
    >


  export type TelaahFarmasiSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    no_resep?: boolean
    resep_identifikasi_pasien?: boolean
    resep_ket_identifikasi_pasien?: boolean
    resep_tepat_obat?: boolean
    resep_ket_tepat_obat?: boolean
    resep_tepat_dosis?: boolean
    resep_ket_tepat_dosis?: boolean
    resep_tepat_cara_pemberian?: boolean
    resep_ket_tepat_cara_pemberian?: boolean
    resep_tepat_waktu_pemberian?: boolean
    resep_ket_tepat_waktu_pemberian?: boolean
    resep_ada_tidak_duplikasi_obat?: boolean
    resep_ket_ada_tidak_duplikasi_obat?: boolean
    resep_interaksi_obat?: boolean
    resep_ket_interaksi_obat?: boolean
    resep_kontra_indikasi_obat?: boolean
    resep_ket_kontra_indikasi_obat?: boolean
    obat_tepat_pasien?: boolean
    obat_tepat_obat?: boolean
    obat_tepat_dosis?: boolean
    obat_tepat_cara_pemberian?: boolean
    obat_tepat_waktu_pemberian?: boolean
    nip?: boolean
  }, ExtArgs["result"]["telaahFarmasi"]>



  export type TelaahFarmasiSelectScalar = {
    no_resep?: boolean
    resep_identifikasi_pasien?: boolean
    resep_ket_identifikasi_pasien?: boolean
    resep_tepat_obat?: boolean
    resep_ket_tepat_obat?: boolean
    resep_tepat_dosis?: boolean
    resep_ket_tepat_dosis?: boolean
    resep_tepat_cara_pemberian?: boolean
    resep_ket_tepat_cara_pemberian?: boolean
    resep_tepat_waktu_pemberian?: boolean
    resep_ket_tepat_waktu_pemberian?: boolean
    resep_ada_tidak_duplikasi_obat?: boolean
    resep_ket_ada_tidak_duplikasi_obat?: boolean
    resep_interaksi_obat?: boolean
    resep_ket_interaksi_obat?: boolean
    resep_kontra_indikasi_obat?: boolean
    resep_ket_kontra_indikasi_obat?: boolean
    obat_tepat_pasien?: boolean
    obat_tepat_obat?: boolean
    obat_tepat_dosis?: boolean
    obat_tepat_cara_pemberian?: boolean
    obat_tepat_waktu_pemberian?: boolean
    nip?: boolean
  }

  export type TelaahFarmasiOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"no_resep" | "resep_identifikasi_pasien" | "resep_ket_identifikasi_pasien" | "resep_tepat_obat" | "resep_ket_tepat_obat" | "resep_tepat_dosis" | "resep_ket_tepat_dosis" | "resep_tepat_cara_pemberian" | "resep_ket_tepat_cara_pemberian" | "resep_tepat_waktu_pemberian" | "resep_ket_tepat_waktu_pemberian" | "resep_ada_tidak_duplikasi_obat" | "resep_ket_ada_tidak_duplikasi_obat" | "resep_interaksi_obat" | "resep_ket_interaksi_obat" | "resep_kontra_indikasi_obat" | "resep_ket_kontra_indikasi_obat" | "obat_tepat_pasien" | "obat_tepat_obat" | "obat_tepat_dosis" | "obat_tepat_cara_pemberian" | "obat_tepat_waktu_pemberian" | "nip", ExtArgs["result"]["telaahFarmasi"]>

  export type $TelaahFarmasiPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TelaahFarmasi"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      no_resep: string
      resep_identifikasi_pasien: $Enums.TelaahStatus | null
      resep_ket_identifikasi_pasien: string | null
      resep_tepat_obat: $Enums.TelaahStatus | null
      resep_ket_tepat_obat: string | null
      resep_tepat_dosis: $Enums.TelaahStatus | null
      resep_ket_tepat_dosis: string | null
      resep_tepat_cara_pemberian: $Enums.TelaahStatus | null
      resep_ket_tepat_cara_pemberian: string | null
      resep_tepat_waktu_pemberian: $Enums.TelaahStatus | null
      resep_ket_tepat_waktu_pemberian: string | null
      resep_ada_tidak_duplikasi_obat: $Enums.TelaahStatus | null
      resep_ket_ada_tidak_duplikasi_obat: string | null
      resep_interaksi_obat: $Enums.TelaahStatus | null
      resep_ket_interaksi_obat: string | null
      resep_kontra_indikasi_obat: $Enums.TelaahStatus | null
      resep_ket_kontra_indikasi_obat: string | null
      obat_tepat_pasien: $Enums.TelaahStatus | null
      obat_tepat_obat: $Enums.TelaahStatus | null
      obat_tepat_dosis: $Enums.TelaahStatus | null
      obat_tepat_cara_pemberian: $Enums.TelaahStatus | null
      obat_tepat_waktu_pemberian: $Enums.TelaahStatus | null
      nip: string | null
    }, ExtArgs["result"]["telaahFarmasi"]>
    composites: {}
  }

  type TelaahFarmasiGetPayload<S extends boolean | null | undefined | TelaahFarmasiDefaultArgs> = $Result.GetResult<Prisma.$TelaahFarmasiPayload, S>

  type TelaahFarmasiCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TelaahFarmasiFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TelaahFarmasiCountAggregateInputType | true
    }

  export interface TelaahFarmasiDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TelaahFarmasi'], meta: { name: 'TelaahFarmasi' } }
    /**
     * Find zero or one TelaahFarmasi that matches the filter.
     * @param {TelaahFarmasiFindUniqueArgs} args - Arguments to find a TelaahFarmasi
     * @example
     * // Get one TelaahFarmasi
     * const telaahFarmasi = await prisma.telaahFarmasi.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TelaahFarmasiFindUniqueArgs>(args: SelectSubset<T, TelaahFarmasiFindUniqueArgs<ExtArgs>>): Prisma__TelaahFarmasiClient<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TelaahFarmasi that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TelaahFarmasiFindUniqueOrThrowArgs} args - Arguments to find a TelaahFarmasi
     * @example
     * // Get one TelaahFarmasi
     * const telaahFarmasi = await prisma.telaahFarmasi.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TelaahFarmasiFindUniqueOrThrowArgs>(args: SelectSubset<T, TelaahFarmasiFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TelaahFarmasiClient<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TelaahFarmasi that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelaahFarmasiFindFirstArgs} args - Arguments to find a TelaahFarmasi
     * @example
     * // Get one TelaahFarmasi
     * const telaahFarmasi = await prisma.telaahFarmasi.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TelaahFarmasiFindFirstArgs>(args?: SelectSubset<T, TelaahFarmasiFindFirstArgs<ExtArgs>>): Prisma__TelaahFarmasiClient<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TelaahFarmasi that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelaahFarmasiFindFirstOrThrowArgs} args - Arguments to find a TelaahFarmasi
     * @example
     * // Get one TelaahFarmasi
     * const telaahFarmasi = await prisma.telaahFarmasi.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TelaahFarmasiFindFirstOrThrowArgs>(args?: SelectSubset<T, TelaahFarmasiFindFirstOrThrowArgs<ExtArgs>>): Prisma__TelaahFarmasiClient<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TelaahFarmasis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelaahFarmasiFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TelaahFarmasis
     * const telaahFarmasis = await prisma.telaahFarmasi.findMany()
     * 
     * // Get first 10 TelaahFarmasis
     * const telaahFarmasis = await prisma.telaahFarmasi.findMany({ take: 10 })
     * 
     * // Only select the `no_resep`
     * const telaahFarmasiWithNo_resepOnly = await prisma.telaahFarmasi.findMany({ select: { no_resep: true } })
     * 
     */
    findMany<T extends TelaahFarmasiFindManyArgs>(args?: SelectSubset<T, TelaahFarmasiFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TelaahFarmasi.
     * @param {TelaahFarmasiCreateArgs} args - Arguments to create a TelaahFarmasi.
     * @example
     * // Create one TelaahFarmasi
     * const TelaahFarmasi = await prisma.telaahFarmasi.create({
     *   data: {
     *     // ... data to create a TelaahFarmasi
     *   }
     * })
     * 
     */
    create<T extends TelaahFarmasiCreateArgs>(args: SelectSubset<T, TelaahFarmasiCreateArgs<ExtArgs>>): Prisma__TelaahFarmasiClient<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TelaahFarmasis.
     * @param {TelaahFarmasiCreateManyArgs} args - Arguments to create many TelaahFarmasis.
     * @example
     * // Create many TelaahFarmasis
     * const telaahFarmasi = await prisma.telaahFarmasi.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TelaahFarmasiCreateManyArgs>(args?: SelectSubset<T, TelaahFarmasiCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a TelaahFarmasi.
     * @param {TelaahFarmasiDeleteArgs} args - Arguments to delete one TelaahFarmasi.
     * @example
     * // Delete one TelaahFarmasi
     * const TelaahFarmasi = await prisma.telaahFarmasi.delete({
     *   where: {
     *     // ... filter to delete one TelaahFarmasi
     *   }
     * })
     * 
     */
    delete<T extends TelaahFarmasiDeleteArgs>(args: SelectSubset<T, TelaahFarmasiDeleteArgs<ExtArgs>>): Prisma__TelaahFarmasiClient<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TelaahFarmasi.
     * @param {TelaahFarmasiUpdateArgs} args - Arguments to update one TelaahFarmasi.
     * @example
     * // Update one TelaahFarmasi
     * const telaahFarmasi = await prisma.telaahFarmasi.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TelaahFarmasiUpdateArgs>(args: SelectSubset<T, TelaahFarmasiUpdateArgs<ExtArgs>>): Prisma__TelaahFarmasiClient<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TelaahFarmasis.
     * @param {TelaahFarmasiDeleteManyArgs} args - Arguments to filter TelaahFarmasis to delete.
     * @example
     * // Delete a few TelaahFarmasis
     * const { count } = await prisma.telaahFarmasi.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TelaahFarmasiDeleteManyArgs>(args?: SelectSubset<T, TelaahFarmasiDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TelaahFarmasis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelaahFarmasiUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TelaahFarmasis
     * const telaahFarmasi = await prisma.telaahFarmasi.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TelaahFarmasiUpdateManyArgs>(args: SelectSubset<T, TelaahFarmasiUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TelaahFarmasi.
     * @param {TelaahFarmasiUpsertArgs} args - Arguments to update or create a TelaahFarmasi.
     * @example
     * // Update or create a TelaahFarmasi
     * const telaahFarmasi = await prisma.telaahFarmasi.upsert({
     *   create: {
     *     // ... data to create a TelaahFarmasi
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TelaahFarmasi we want to update
     *   }
     * })
     */
    upsert<T extends TelaahFarmasiUpsertArgs>(args: SelectSubset<T, TelaahFarmasiUpsertArgs<ExtArgs>>): Prisma__TelaahFarmasiClient<$Result.GetResult<Prisma.$TelaahFarmasiPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TelaahFarmasis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelaahFarmasiCountArgs} args - Arguments to filter TelaahFarmasis to count.
     * @example
     * // Count the number of TelaahFarmasis
     * const count = await prisma.telaahFarmasi.count({
     *   where: {
     *     // ... the filter for the TelaahFarmasis we want to count
     *   }
     * })
    **/
    count<T extends TelaahFarmasiCountArgs>(
      args?: Subset<T, TelaahFarmasiCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TelaahFarmasiCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TelaahFarmasi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelaahFarmasiAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TelaahFarmasiAggregateArgs>(args: Subset<T, TelaahFarmasiAggregateArgs>): Prisma.PrismaPromise<GetTelaahFarmasiAggregateType<T>>

    /**
     * Group by TelaahFarmasi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TelaahFarmasiGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TelaahFarmasiGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TelaahFarmasiGroupByArgs['orderBy'] }
        : { orderBy?: TelaahFarmasiGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TelaahFarmasiGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTelaahFarmasiGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TelaahFarmasi model
   */
  readonly fields: TelaahFarmasiFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TelaahFarmasi.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TelaahFarmasiClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TelaahFarmasi model
   */
  interface TelaahFarmasiFieldRefs {
    readonly no_resep: FieldRef<"TelaahFarmasi", 'String'>
    readonly resep_identifikasi_pasien: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly resep_ket_identifikasi_pasien: FieldRef<"TelaahFarmasi", 'String'>
    readonly resep_tepat_obat: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly resep_ket_tepat_obat: FieldRef<"TelaahFarmasi", 'String'>
    readonly resep_tepat_dosis: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly resep_ket_tepat_dosis: FieldRef<"TelaahFarmasi", 'String'>
    readonly resep_tepat_cara_pemberian: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly resep_ket_tepat_cara_pemberian: FieldRef<"TelaahFarmasi", 'String'>
    readonly resep_tepat_waktu_pemberian: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly resep_ket_tepat_waktu_pemberian: FieldRef<"TelaahFarmasi", 'String'>
    readonly resep_ada_tidak_duplikasi_obat: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly resep_ket_ada_tidak_duplikasi_obat: FieldRef<"TelaahFarmasi", 'String'>
    readonly resep_interaksi_obat: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly resep_ket_interaksi_obat: FieldRef<"TelaahFarmasi", 'String'>
    readonly resep_kontra_indikasi_obat: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly resep_ket_kontra_indikasi_obat: FieldRef<"TelaahFarmasi", 'String'>
    readonly obat_tepat_pasien: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly obat_tepat_obat: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly obat_tepat_dosis: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly obat_tepat_cara_pemberian: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly obat_tepat_waktu_pemberian: FieldRef<"TelaahFarmasi", 'TelaahStatus'>
    readonly nip: FieldRef<"TelaahFarmasi", 'String'>
  }
    

  // Custom InputTypes
  /**
   * TelaahFarmasi findUnique
   */
  export type TelaahFarmasiFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * Filter, which TelaahFarmasi to fetch.
     */
    where: TelaahFarmasiWhereUniqueInput
  }

  /**
   * TelaahFarmasi findUniqueOrThrow
   */
  export type TelaahFarmasiFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * Filter, which TelaahFarmasi to fetch.
     */
    where: TelaahFarmasiWhereUniqueInput
  }

  /**
   * TelaahFarmasi findFirst
   */
  export type TelaahFarmasiFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * Filter, which TelaahFarmasi to fetch.
     */
    where?: TelaahFarmasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TelaahFarmasis to fetch.
     */
    orderBy?: TelaahFarmasiOrderByWithRelationInput | TelaahFarmasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TelaahFarmasis.
     */
    cursor?: TelaahFarmasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TelaahFarmasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TelaahFarmasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TelaahFarmasis.
     */
    distinct?: TelaahFarmasiScalarFieldEnum | TelaahFarmasiScalarFieldEnum[]
  }

  /**
   * TelaahFarmasi findFirstOrThrow
   */
  export type TelaahFarmasiFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * Filter, which TelaahFarmasi to fetch.
     */
    where?: TelaahFarmasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TelaahFarmasis to fetch.
     */
    orderBy?: TelaahFarmasiOrderByWithRelationInput | TelaahFarmasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TelaahFarmasis.
     */
    cursor?: TelaahFarmasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TelaahFarmasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TelaahFarmasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TelaahFarmasis.
     */
    distinct?: TelaahFarmasiScalarFieldEnum | TelaahFarmasiScalarFieldEnum[]
  }

  /**
   * TelaahFarmasi findMany
   */
  export type TelaahFarmasiFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * Filter, which TelaahFarmasis to fetch.
     */
    where?: TelaahFarmasiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TelaahFarmasis to fetch.
     */
    orderBy?: TelaahFarmasiOrderByWithRelationInput | TelaahFarmasiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TelaahFarmasis.
     */
    cursor?: TelaahFarmasiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TelaahFarmasis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TelaahFarmasis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TelaahFarmasis.
     */
    distinct?: TelaahFarmasiScalarFieldEnum | TelaahFarmasiScalarFieldEnum[]
  }

  /**
   * TelaahFarmasi create
   */
  export type TelaahFarmasiCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * The data needed to create a TelaahFarmasi.
     */
    data: XOR<TelaahFarmasiCreateInput, TelaahFarmasiUncheckedCreateInput>
  }

  /**
   * TelaahFarmasi createMany
   */
  export type TelaahFarmasiCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TelaahFarmasis.
     */
    data: TelaahFarmasiCreateManyInput | TelaahFarmasiCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TelaahFarmasi update
   */
  export type TelaahFarmasiUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * The data needed to update a TelaahFarmasi.
     */
    data: XOR<TelaahFarmasiUpdateInput, TelaahFarmasiUncheckedUpdateInput>
    /**
     * Choose, which TelaahFarmasi to update.
     */
    where: TelaahFarmasiWhereUniqueInput
  }

  /**
   * TelaahFarmasi updateMany
   */
  export type TelaahFarmasiUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TelaahFarmasis.
     */
    data: XOR<TelaahFarmasiUpdateManyMutationInput, TelaahFarmasiUncheckedUpdateManyInput>
    /**
     * Filter which TelaahFarmasis to update
     */
    where?: TelaahFarmasiWhereInput
    /**
     * Limit how many TelaahFarmasis to update.
     */
    limit?: number
  }

  /**
   * TelaahFarmasi upsert
   */
  export type TelaahFarmasiUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * The filter to search for the TelaahFarmasi to update in case it exists.
     */
    where: TelaahFarmasiWhereUniqueInput
    /**
     * In case the TelaahFarmasi found by the `where` argument doesn't exist, create a new TelaahFarmasi with this data.
     */
    create: XOR<TelaahFarmasiCreateInput, TelaahFarmasiUncheckedCreateInput>
    /**
     * In case the TelaahFarmasi was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TelaahFarmasiUpdateInput, TelaahFarmasiUncheckedUpdateInput>
  }

  /**
   * TelaahFarmasi delete
   */
  export type TelaahFarmasiDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
    /**
     * Filter which TelaahFarmasi to delete.
     */
    where: TelaahFarmasiWhereUniqueInput
  }

  /**
   * TelaahFarmasi deleteMany
   */
  export type TelaahFarmasiDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TelaahFarmasis to delete
     */
    where?: TelaahFarmasiWhereInput
    /**
     * Limit how many TelaahFarmasis to delete.
     */
    limit?: number
  }

  /**
   * TelaahFarmasi without action
   */
  export type TelaahFarmasiDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TelaahFarmasi
     */
    select?: TelaahFarmasiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TelaahFarmasi
     */
    omit?: TelaahFarmasiOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const Booking_operasiScalarFieldEnum: {
    no_rawat: 'no_rawat',
    kode_paket: 'kode_paket',
    tanggal: 'tanggal',
    jam_mulai: 'jam_mulai',
    jam_selesai: 'jam_selesai',
    status: 'status',
    kd_dokter: 'kd_dokter',
    kd_ruang_ok: 'kd_ruang_ok'
  };

  export type Booking_operasiScalarFieldEnum = (typeof Booking_operasiScalarFieldEnum)[keyof typeof Booking_operasiScalarFieldEnum]


  export const DatabarangScalarFieldEnum: {
    kode_brng: 'kode_brng',
    nama_brng: 'nama_brng',
    kode_satbesar: 'kode_satbesar',
    kode_sat: 'kode_sat',
    letak_barang: 'letak_barang',
    dasar: 'dasar',
    h_beli: 'h_beli',
    ralan: 'ralan',
    kelas1: 'kelas1',
    kelas2: 'kelas2',
    kelas3: 'kelas3',
    utama: 'utama',
    vip: 'vip',
    vvip: 'vvip',
    beliluar: 'beliluar',
    jualbebas: 'jualbebas',
    karyawan: 'karyawan',
    stokminimal: 'stokminimal',
    kdjns: 'kdjns',
    isi: 'isi',
    kapasitas: 'kapasitas',
    expire: 'expire',
    status: 'status',
    kode_industri: 'kode_industri',
    kode_kategori: 'kode_kategori',
    kode_golongan: 'kode_golongan'
  };

  export type DatabarangScalarFieldEnum = (typeof DatabarangScalarFieldEnum)[keyof typeof DatabarangScalarFieldEnum]


  export const DataTriaseIgdScalarFieldEnum: {
    no_rawat: 'no_rawat',
    tgl_kunjungan: 'tgl_kunjungan',
    cara_masuk: 'cara_masuk',
    alat_transportasi: 'alat_transportasi',
    alasan_kedatangan: 'alasan_kedatangan',
    keterangan_kedatangan: 'keterangan_kedatangan',
    kode_kasus: 'kode_kasus',
    tekanan_darah: 'tekanan_darah',
    nadi: 'nadi',
    pernapasan: 'pernapasan',
    suhu: 'suhu',
    saturasi_o2: 'saturasi_o2',
    nyeri: 'nyeri'
  };

  export type DataTriaseIgdScalarFieldEnum = (typeof DataTriaseIgdScalarFieldEnum)[keyof typeof DataTriaseIgdScalarFieldEnum]


  export const DetailNotaInapScalarFieldEnum: {
    noRawat: 'noRawat',
    namaBayar: 'namaBayar',
    besarPpn: 'besarPpn',
    besarBayar: 'besarBayar'
  };

  export type DetailNotaInapScalarFieldEnum = (typeof DetailNotaInapScalarFieldEnum)[keyof typeof DetailNotaInapScalarFieldEnum]


  export const DetailNotaJalanScalarFieldEnum: {
    noRawat: 'noRawat',
    namaBayar: 'namaBayar',
    besarppn: 'besarppn',
    besarBayar: 'besarBayar'
  };

  export type DetailNotaJalanScalarFieldEnum = (typeof DetailNotaJalanScalarFieldEnum)[keyof typeof DetailNotaJalanScalarFieldEnum]


  export const DokterScalarFieldEnum: {
    kd_dokter: 'kd_dokter',
    nm_dokter: 'nm_dokter',
    jk: 'jk',
    tmp_lahir: 'tmp_lahir',
    tgl_lahir: 'tgl_lahir',
    gol_drh: 'gol_drh',
    agama: 'agama',
    almt_tgl: 'almt_tgl',
    no_telp: 'no_telp',
    email: 'email',
    stts_nikah: 'stts_nikah',
    kd_sps: 'kd_sps',
    alumni: 'alumni',
    no_ijn_praktek: 'no_ijn_praktek',
    status: 'status'
  };

  export type DokterScalarFieldEnum = (typeof DokterScalarFieldEnum)[keyof typeof DokterScalarFieldEnum]


  export const KamarScalarFieldEnum: {
    kdKamar: 'kdKamar',
    kdBangsal: 'kdBangsal',
    tarifKamar: 'tarifKamar',
    status: 'status',
    kelas: 'kelas',
    statusData: 'statusData'
  };

  export type KamarScalarFieldEnum = (typeof KamarScalarFieldEnum)[keyof typeof KamarScalarFieldEnum]


  export const OperasiScalarFieldEnum: {
    no_rawat: 'no_rawat',
    tgl_operasi: 'tgl_operasi',
    jenis_anasthesi: 'jenis_anasthesi',
    kategori: 'kategori',
    operator1: 'operator1',
    operator2: 'operator2',
    operator3: 'operator3',
    asisten_operator1: 'asisten_operator1',
    asisten_operator2: 'asisten_operator2',
    asisten_operator3: 'asisten_operator3',
    instrumen: 'instrumen',
    dokter_anak: 'dokter_anak',
    perawaat_resusitas: 'perawaat_resusitas',
    dokter_anestesi: 'dokter_anestesi',
    asisten_anestesi: 'asisten_anestesi',
    asisten_anestesi2: 'asisten_anestesi2',
    bidan: 'bidan',
    bidan2: 'bidan2',
    bidan3: 'bidan3',
    perawat_luar: 'perawat_luar',
    omloop: 'omloop',
    omloop2: 'omloop2',
    omloop3: 'omloop3',
    omloop4: 'omloop4',
    omloop5: 'omloop5',
    dokter_pjanak: 'dokter_pjanak',
    dokter_umum: 'dokter_umum',
    kode_paket: 'kode_paket',
    biayaoperator1: 'biayaoperator1',
    biayaoperator2: 'biayaoperator2',
    biayaoperator3: 'biayaoperator3',
    biayaasisten_operator1: 'biayaasisten_operator1',
    biayaasisten_operator2: 'biayaasisten_operator2',
    biayaasisten_operator3: 'biayaasisten_operator3',
    biayainstrumen: 'biayainstrumen',
    biayadokter_anak: 'biayadokter_anak',
    biayaperawaat_resusitas: 'biayaperawaat_resusitas',
    biayadokter_anestesi: 'biayadokter_anestesi',
    biayaasisten_anestesi: 'biayaasisten_anestesi',
    biayaasisten_anestesi2: 'biayaasisten_anestesi2',
    biayabidan: 'biayabidan',
    biayabidan2: 'biayabidan2',
    biayabidan3: 'biayabidan3',
    biayaperawat_luar: 'biayaperawat_luar',
    biayaalat: 'biayaalat',
    biayasewaok: 'biayasewaok',
    akomodasi: 'akomodasi',
    bagian_rs: 'bagian_rs',
    biaya_omloop: 'biaya_omloop',
    biaya_omloop2: 'biaya_omloop2',
    biaya_omloop3: 'biaya_omloop3',
    biaya_omloop4: 'biaya_omloop4',
    biaya_omloop5: 'biaya_omloop5',
    biayasarpras: 'biayasarpras',
    biaya_dokter_pjanak: 'biaya_dokter_pjanak',
    biaya_dokter_umum: 'biaya_dokter_umum',
    status: 'status'
  };

  export type OperasiScalarFieldEnum = (typeof OperasiScalarFieldEnum)[keyof typeof OperasiScalarFieldEnum]


  export const OpnameScalarFieldEnum: {
    kode_brng: 'kode_brng',
    h_beli: 'h_beli',
    tanggal: 'tanggal',
    stok: 'stok',
    real: 'real',
    selisih: 'selisih',
    nomihilang: 'nomihilang',
    lebih: 'lebih',
    nomilebih: 'nomilebih',
    keterangan: 'keterangan',
    kd_bangsal: 'kd_bangsal',
    no_batch: 'no_batch',
    no_faktur: 'no_faktur'
  };

  export type OpnameScalarFieldEnum = (typeof OpnameScalarFieldEnum)[keyof typeof OpnameScalarFieldEnum]


  export const PeriksaLabScalarFieldEnum: {
    no_rawat: 'no_rawat',
    nip: 'nip',
    kd_jenis_prw: 'kd_jenis_prw',
    tgl_periksa: 'tgl_periksa',
    jam: 'jam',
    dokter_perujuk: 'dokter_perujuk',
    bagian_rs: 'bagian_rs',
    bhp: 'bhp',
    tarif_perujuk: 'tarif_perujuk',
    tarif_tindakan_dokter: 'tarif_tindakan_dokter',
    tarif_tindakan_petugas: 'tarif_tindakan_petugas',
    kso: 'kso',
    menejemen: 'menejemen',
    biaya: 'biaya',
    kd_dokter: 'kd_dokter',
    status: 'status',
    kategori: 'kategori'
  };

  export type PeriksaLabScalarFieldEnum = (typeof PeriksaLabScalarFieldEnum)[keyof typeof PeriksaLabScalarFieldEnum]


  export const PetugasScalarFieldEnum: {
    nip: 'nip',
    nama: 'nama',
    jk: 'jk',
    tmpLahir: 'tmpLahir',
    tglLahir: 'tglLahir',
    golDarah: 'golDarah',
    agama: 'agama',
    sttsNikah: 'sttsNikah',
    alamat: 'alamat',
    kdJbtn: 'kdJbtn',
    noTelp: 'noTelp',
    email: 'email',
    status: 'status'
  };

  export type PetugasScalarFieldEnum = (typeof PetugasScalarFieldEnum)[keyof typeof PetugasScalarFieldEnum]


  export const PoliklinikScalarFieldEnum: {
    kd_poli: 'kd_poli',
    nm_poli: 'nm_poli',
    registrasi: 'registrasi',
    registrasilama: 'registrasilama',
    status: 'status'
  };

  export type PoliklinikScalarFieldEnum = (typeof PoliklinikScalarFieldEnum)[keyof typeof PoliklinikScalarFieldEnum]


  export const RegPeriksaScalarFieldEnum: {
    no_reg: 'no_reg',
    no_rawat: 'no_rawat',
    tgl_registrasi: 'tgl_registrasi',
    jam_reg: 'jam_reg',
    kd_dokter: 'kd_dokter',
    no_rkm_medis: 'no_rkm_medis',
    kd_poli: 'kd_poli',
    p_jawab: 'p_jawab',
    almt_pj: 'almt_pj',
    hubunganpj: 'hubunganpj',
    biaya_reg: 'biaya_reg',
    stts: 'stts',
    stts_daftar: 'stts_daftar',
    status_lanjut: 'status_lanjut',
    kd_pj: 'kd_pj',
    umurdaftar: 'umurdaftar',
    sttsumur: 'sttsumur',
    status_bayar: 'status_bayar',
    status_poli: 'status_poli'
  };

  export type RegPeriksaScalarFieldEnum = (typeof RegPeriksaScalarFieldEnum)[keyof typeof RegPeriksaScalarFieldEnum]


  export const ResepObatScalarFieldEnum: {
    no_resep: 'no_resep',
    tgl_perawatan: 'tgl_perawatan',
    jam: 'jam',
    no_rawat: 'no_rawat',
    kd_dokter: 'kd_dokter',
    tgl_peresepan: 'tgl_peresepan',
    jam_peresepan: 'jam_peresepan',
    status: 'status',
    tgl_penyerahan: 'tgl_penyerahan',
    jam_penyerahan: 'jam_penyerahan'
  };

  export type ResepObatScalarFieldEnum = (typeof ResepObatScalarFieldEnum)[keyof typeof ResepObatScalarFieldEnum]


  export const RuangOkScalarFieldEnum: {
    kd_ruang_ok: 'kd_ruang_ok',
    nm_ruang_ok: 'nm_ruang_ok'
  };

  export type RuangOkScalarFieldEnum = (typeof RuangOkScalarFieldEnum)[keyof typeof RuangOkScalarFieldEnum]


  export const TelaahFarmasiScalarFieldEnum: {
    no_resep: 'no_resep',
    resep_identifikasi_pasien: 'resep_identifikasi_pasien',
    resep_ket_identifikasi_pasien: 'resep_ket_identifikasi_pasien',
    resep_tepat_obat: 'resep_tepat_obat',
    resep_ket_tepat_obat: 'resep_ket_tepat_obat',
    resep_tepat_dosis: 'resep_tepat_dosis',
    resep_ket_tepat_dosis: 'resep_ket_tepat_dosis',
    resep_tepat_cara_pemberian: 'resep_tepat_cara_pemberian',
    resep_ket_tepat_cara_pemberian: 'resep_ket_tepat_cara_pemberian',
    resep_tepat_waktu_pemberian: 'resep_tepat_waktu_pemberian',
    resep_ket_tepat_waktu_pemberian: 'resep_ket_tepat_waktu_pemberian',
    resep_ada_tidak_duplikasi_obat: 'resep_ada_tidak_duplikasi_obat',
    resep_ket_ada_tidak_duplikasi_obat: 'resep_ket_ada_tidak_duplikasi_obat',
    resep_interaksi_obat: 'resep_interaksi_obat',
    resep_ket_interaksi_obat: 'resep_ket_interaksi_obat',
    resep_kontra_indikasi_obat: 'resep_kontra_indikasi_obat',
    resep_ket_kontra_indikasi_obat: 'resep_ket_kontra_indikasi_obat',
    obat_tepat_pasien: 'obat_tepat_pasien',
    obat_tepat_obat: 'obat_tepat_obat',
    obat_tepat_dosis: 'obat_tepat_dosis',
    obat_tepat_cara_pemberian: 'obat_tepat_cara_pemberian',
    obat_tepat_waktu_pemberian: 'obat_tepat_waktu_pemberian',
    nip: 'nip'
  };

  export type TelaahFarmasiScalarFieldEnum = (typeof TelaahFarmasiScalarFieldEnum)[keyof typeof TelaahFarmasiScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const booking_operasiOrderByRelevanceFieldEnum: {
    no_rawat: 'no_rawat',
    kode_paket: 'kode_paket',
    kd_dokter: 'kd_dokter',
    kd_ruang_ok: 'kd_ruang_ok'
  };

  export type booking_operasiOrderByRelevanceFieldEnum = (typeof booking_operasiOrderByRelevanceFieldEnum)[keyof typeof booking_operasiOrderByRelevanceFieldEnum]


  export const databarangOrderByRelevanceFieldEnum: {
    kode_brng: 'kode_brng',
    nama_brng: 'nama_brng',
    kode_satbesar: 'kode_satbesar',
    kode_sat: 'kode_sat',
    letak_barang: 'letak_barang',
    kdjns: 'kdjns',
    kode_industri: 'kode_industri',
    kode_kategori: 'kode_kategori',
    kode_golongan: 'kode_golongan'
  };

  export type databarangOrderByRelevanceFieldEnum = (typeof databarangOrderByRelevanceFieldEnum)[keyof typeof databarangOrderByRelevanceFieldEnum]


  export const DataTriaseIgdOrderByRelevanceFieldEnum: {
    no_rawat: 'no_rawat',
    keterangan_kedatangan: 'keterangan_kedatangan',
    kode_kasus: 'kode_kasus',
    tekanan_darah: 'tekanan_darah',
    nadi: 'nadi',
    pernapasan: 'pernapasan',
    suhu: 'suhu',
    saturasi_o2: 'saturasi_o2',
    nyeri: 'nyeri'
  };

  export type DataTriaseIgdOrderByRelevanceFieldEnum = (typeof DataTriaseIgdOrderByRelevanceFieldEnum)[keyof typeof DataTriaseIgdOrderByRelevanceFieldEnum]


  export const DetailNotaInapOrderByRelevanceFieldEnum: {
    noRawat: 'noRawat',
    namaBayar: 'namaBayar'
  };

  export type DetailNotaInapOrderByRelevanceFieldEnum = (typeof DetailNotaInapOrderByRelevanceFieldEnum)[keyof typeof DetailNotaInapOrderByRelevanceFieldEnum]


  export const DetailNotaJalanOrderByRelevanceFieldEnum: {
    noRawat: 'noRawat',
    namaBayar: 'namaBayar'
  };

  export type DetailNotaJalanOrderByRelevanceFieldEnum = (typeof DetailNotaJalanOrderByRelevanceFieldEnum)[keyof typeof DetailNotaJalanOrderByRelevanceFieldEnum]


  export const dokterOrderByRelevanceFieldEnum: {
    kd_dokter: 'kd_dokter',
    nm_dokter: 'nm_dokter',
    tmp_lahir: 'tmp_lahir',
    agama: 'agama',
    almt_tgl: 'almt_tgl',
    no_telp: 'no_telp',
    email: 'email',
    kd_sps: 'kd_sps',
    alumni: 'alumni',
    no_ijn_praktek: 'no_ijn_praktek'
  };

  export type dokterOrderByRelevanceFieldEnum = (typeof dokterOrderByRelevanceFieldEnum)[keyof typeof dokterOrderByRelevanceFieldEnum]


  export const KamarOrderByRelevanceFieldEnum: {
    kdKamar: 'kdKamar',
    kdBangsal: 'kdBangsal'
  };

  export type KamarOrderByRelevanceFieldEnum = (typeof KamarOrderByRelevanceFieldEnum)[keyof typeof KamarOrderByRelevanceFieldEnum]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const OperasiOrderByRelevanceFieldEnum: {
    no_rawat: 'no_rawat',
    jenis_anasthesi: 'jenis_anasthesi',
    kategori: 'kategori',
    operator1: 'operator1',
    operator2: 'operator2',
    operator3: 'operator3',
    asisten_operator1: 'asisten_operator1',
    asisten_operator2: 'asisten_operator2',
    asisten_operator3: 'asisten_operator3',
    instrumen: 'instrumen',
    dokter_anak: 'dokter_anak',
    perawaat_resusitas: 'perawaat_resusitas',
    dokter_anestesi: 'dokter_anestesi',
    asisten_anestesi: 'asisten_anestesi',
    asisten_anestesi2: 'asisten_anestesi2',
    bidan: 'bidan',
    bidan2: 'bidan2',
    bidan3: 'bidan3',
    perawat_luar: 'perawat_luar',
    omloop: 'omloop',
    omloop2: 'omloop2',
    omloop3: 'omloop3',
    omloop4: 'omloop4',
    omloop5: 'omloop5',
    dokter_pjanak: 'dokter_pjanak',
    dokter_umum: 'dokter_umum',
    kode_paket: 'kode_paket',
    status: 'status'
  };

  export type OperasiOrderByRelevanceFieldEnum = (typeof OperasiOrderByRelevanceFieldEnum)[keyof typeof OperasiOrderByRelevanceFieldEnum]


  export const OpnameOrderByRelevanceFieldEnum: {
    kode_brng: 'kode_brng',
    keterangan: 'keterangan',
    kd_bangsal: 'kd_bangsal',
    no_batch: 'no_batch',
    no_faktur: 'no_faktur'
  };

  export type OpnameOrderByRelevanceFieldEnum = (typeof OpnameOrderByRelevanceFieldEnum)[keyof typeof OpnameOrderByRelevanceFieldEnum]


  export const PeriksaLabOrderByRelevanceFieldEnum: {
    no_rawat: 'no_rawat',
    nip: 'nip',
    kd_jenis_prw: 'kd_jenis_prw',
    dokter_perujuk: 'dokter_perujuk',
    kd_dokter: 'kd_dokter'
  };

  export type PeriksaLabOrderByRelevanceFieldEnum = (typeof PeriksaLabOrderByRelevanceFieldEnum)[keyof typeof PeriksaLabOrderByRelevanceFieldEnum]


  export const PetugasOrderByRelevanceFieldEnum: {
    nip: 'nip',
    nama: 'nama',
    tmpLahir: 'tmpLahir',
    agama: 'agama',
    alamat: 'alamat',
    kdJbtn: 'kdJbtn',
    noTelp: 'noTelp',
    email: 'email'
  };

  export type PetugasOrderByRelevanceFieldEnum = (typeof PetugasOrderByRelevanceFieldEnum)[keyof typeof PetugasOrderByRelevanceFieldEnum]


  export const PoliklinikOrderByRelevanceFieldEnum: {
    kd_poli: 'kd_poli',
    nm_poli: 'nm_poli'
  };

  export type PoliklinikOrderByRelevanceFieldEnum = (typeof PoliklinikOrderByRelevanceFieldEnum)[keyof typeof PoliklinikOrderByRelevanceFieldEnum]


  export const RegPeriksaOrderByRelevanceFieldEnum: {
    no_reg: 'no_reg',
    no_rawat: 'no_rawat',
    kd_dokter: 'kd_dokter',
    no_rkm_medis: 'no_rkm_medis',
    kd_poli: 'kd_poli',
    p_jawab: 'p_jawab',
    almt_pj: 'almt_pj',
    hubunganpj: 'hubunganpj',
    kd_pj: 'kd_pj'
  };

  export type RegPeriksaOrderByRelevanceFieldEnum = (typeof RegPeriksaOrderByRelevanceFieldEnum)[keyof typeof RegPeriksaOrderByRelevanceFieldEnum]


  export const ResepObatOrderByRelevanceFieldEnum: {
    no_resep: 'no_resep',
    no_rawat: 'no_rawat',
    kd_dokter: 'kd_dokter'
  };

  export type ResepObatOrderByRelevanceFieldEnum = (typeof ResepObatOrderByRelevanceFieldEnum)[keyof typeof ResepObatOrderByRelevanceFieldEnum]


  export const RuangOkOrderByRelevanceFieldEnum: {
    kd_ruang_ok: 'kd_ruang_ok',
    nm_ruang_ok: 'nm_ruang_ok'
  };

  export type RuangOkOrderByRelevanceFieldEnum = (typeof RuangOkOrderByRelevanceFieldEnum)[keyof typeof RuangOkOrderByRelevanceFieldEnum]


  export const TelaahFarmasiOrderByRelevanceFieldEnum: {
    no_resep: 'no_resep',
    resep_ket_identifikasi_pasien: 'resep_ket_identifikasi_pasien',
    resep_ket_tepat_obat: 'resep_ket_tepat_obat',
    resep_ket_tepat_dosis: 'resep_ket_tepat_dosis',
    resep_ket_tepat_cara_pemberian: 'resep_ket_tepat_cara_pemberian',
    resep_ket_tepat_waktu_pemberian: 'resep_ket_tepat_waktu_pemberian',
    resep_ket_ada_tidak_duplikasi_obat: 'resep_ket_ada_tidak_duplikasi_obat',
    resep_ket_interaksi_obat: 'resep_ket_interaksi_obat',
    resep_ket_kontra_indikasi_obat: 'resep_ket_kontra_indikasi_obat',
    nip: 'nip'
  };

  export type TelaahFarmasiOrderByRelevanceFieldEnum = (typeof TelaahFarmasiOrderByRelevanceFieldEnum)[keyof typeof TelaahFarmasiOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'StatusBookingOperasi'
   */
  export type EnumStatusBookingOperasiFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusBookingOperasi'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'StatusBarang'
   */
  export type EnumStatusBarangFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusBarang'>
    


  /**
   * Reference to a field of type 'CaraMasuk'
   */
  export type EnumCaraMasukFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CaraMasuk'>
    


  /**
   * Reference to a field of type 'AlatTransportasi'
   */
  export type EnumAlatTransportasiFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AlatTransportasi'>
    


  /**
   * Reference to a field of type 'AlasanKedatangan'
   */
  export type EnumAlasanKedatanganFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AlasanKedatangan'>
    


  /**
   * Reference to a field of type 'JenisKelamin'
   */
  export type EnumJenisKelaminFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JenisKelamin'>
    


  /**
   * Reference to a field of type 'GolonganDarah'
   */
  export type EnumGolonganDarahFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GolonganDarah'>
    


  /**
   * Reference to a field of type 'StatusNikah'
   */
  export type EnumStatusNikahFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusNikah'>
    


  /**
   * Reference to a field of type 'StatusDokter'
   */
  export type EnumStatusDokterFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusDokter'>
    


  /**
   * Reference to a field of type 'StatusKamar'
   */
  export type EnumStatusKamarFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusKamar'>
    


  /**
   * Reference to a field of type 'KelasKamar'
   */
  export type EnumKelasKamarFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'KelasKamar'>
    


  /**
   * Reference to a field of type 'StatusData'
   */
  export type EnumStatusDataFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusData'>
    


  /**
   * Reference to a field of type 'StatusPeriksaLab'
   */
  export type EnumStatusPeriksaLabFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusPeriksaLab'>
    


  /**
   * Reference to a field of type 'KategoriPeriksaLab'
   */
  export type EnumKategoriPeriksaLabFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'KategoriPeriksaLab'>
    


  /**
   * Reference to a field of type 'GolDarah'
   */
  export type EnumGolDarahFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GolDarah'>
    


  /**
   * Reference to a field of type 'StatusPetugas'
   */
  export type EnumStatusPetugasFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusPetugas'>
    


  /**
   * Reference to a field of type 'PoliklinikStatus'
   */
  export type EnumPoliklinikStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PoliklinikStatus'>
    


  /**
   * Reference to a field of type 'StatusRegPeriksa'
   */
  export type EnumStatusRegPeriksaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusRegPeriksa'>
    


  /**
   * Reference to a field of type 'StatusDaftar'
   */
  export type EnumStatusDaftarFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusDaftar'>
    


  /**
   * Reference to a field of type 'StatusLanjut'
   */
  export type EnumStatusLanjutFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusLanjut'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'StatusUmur'
   */
  export type EnumStatusUmurFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusUmur'>
    


  /**
   * Reference to a field of type 'StatusBayar'
   */
  export type EnumStatusBayarFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusBayar'>
    


  /**
   * Reference to a field of type 'StatusPoli'
   */
  export type EnumStatusPoliFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusPoli'>
    


  /**
   * Reference to a field of type 'StatusResepObat'
   */
  export type EnumStatusResepObatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusResepObat'>
    


  /**
   * Reference to a field of type 'TelaahStatus'
   */
  export type EnumTelaahStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TelaahStatus'>
    
  /**
   * Deep Input Types
   */


  export type booking_operasiWhereInput = {
    AND?: booking_operasiWhereInput | booking_operasiWhereInput[]
    OR?: booking_operasiWhereInput[]
    NOT?: booking_operasiWhereInput | booking_operasiWhereInput[]
    no_rawat?: StringFilter<"booking_operasi"> | string
    kode_paket?: StringFilter<"booking_operasi"> | string
    tanggal?: DateTimeFilter<"booking_operasi"> | Date | string
    jam_mulai?: DateTimeFilter<"booking_operasi"> | Date | string
    jam_selesai?: DateTimeFilter<"booking_operasi"> | Date | string
    status?: EnumStatusBookingOperasiFilter<"booking_operasi"> | $Enums.StatusBookingOperasi
    kd_dokter?: StringFilter<"booking_operasi"> | string
    kd_ruang_ok?: StringFilter<"booking_operasi"> | string
  }

  export type booking_operasiOrderByWithRelationInput = {
    no_rawat?: SortOrder
    kode_paket?: SortOrder
    tanggal?: SortOrder
    jam_mulai?: SortOrder
    jam_selesai?: SortOrder
    status?: SortOrder
    kd_dokter?: SortOrder
    kd_ruang_ok?: SortOrder
    _relevance?: booking_operasiOrderByRelevanceInput
  }

  export type booking_operasiWhereUniqueInput = Prisma.AtLeast<{
    no_rawat_kode_paket_tanggal_jam_mulai?: booking_operasiNo_rawatKode_paketTanggalJam_mulaiCompoundUniqueInput
    AND?: booking_operasiWhereInput | booking_operasiWhereInput[]
    OR?: booking_operasiWhereInput[]
    NOT?: booking_operasiWhereInput | booking_operasiWhereInput[]
    no_rawat?: StringFilter<"booking_operasi"> | string
    kode_paket?: StringFilter<"booking_operasi"> | string
    tanggal?: DateTimeFilter<"booking_operasi"> | Date | string
    jam_mulai?: DateTimeFilter<"booking_operasi"> | Date | string
    jam_selesai?: DateTimeFilter<"booking_operasi"> | Date | string
    status?: EnumStatusBookingOperasiFilter<"booking_operasi"> | $Enums.StatusBookingOperasi
    kd_dokter?: StringFilter<"booking_operasi"> | string
    kd_ruang_ok?: StringFilter<"booking_operasi"> | string
  }, "no_rawat_kode_paket_tanggal_jam_mulai">

  export type booking_operasiOrderByWithAggregationInput = {
    no_rawat?: SortOrder
    kode_paket?: SortOrder
    tanggal?: SortOrder
    jam_mulai?: SortOrder
    jam_selesai?: SortOrder
    status?: SortOrder
    kd_dokter?: SortOrder
    kd_ruang_ok?: SortOrder
    _count?: booking_operasiCountOrderByAggregateInput
    _max?: booking_operasiMaxOrderByAggregateInput
    _min?: booking_operasiMinOrderByAggregateInput
  }

  export type booking_operasiScalarWhereWithAggregatesInput = {
    AND?: booking_operasiScalarWhereWithAggregatesInput | booking_operasiScalarWhereWithAggregatesInput[]
    OR?: booking_operasiScalarWhereWithAggregatesInput[]
    NOT?: booking_operasiScalarWhereWithAggregatesInput | booking_operasiScalarWhereWithAggregatesInput[]
    no_rawat?: StringWithAggregatesFilter<"booking_operasi"> | string
    kode_paket?: StringWithAggregatesFilter<"booking_operasi"> | string
    tanggal?: DateTimeWithAggregatesFilter<"booking_operasi"> | Date | string
    jam_mulai?: DateTimeWithAggregatesFilter<"booking_operasi"> | Date | string
    jam_selesai?: DateTimeWithAggregatesFilter<"booking_operasi"> | Date | string
    status?: EnumStatusBookingOperasiWithAggregatesFilter<"booking_operasi"> | $Enums.StatusBookingOperasi
    kd_dokter?: StringWithAggregatesFilter<"booking_operasi"> | string
    kd_ruang_ok?: StringWithAggregatesFilter<"booking_operasi"> | string
  }

  export type databarangWhereInput = {
    AND?: databarangWhereInput | databarangWhereInput[]
    OR?: databarangWhereInput[]
    NOT?: databarangWhereInput | databarangWhereInput[]
    kode_brng?: StringFilter<"databarang"> | string
    nama_brng?: StringFilter<"databarang"> | string
    kode_satbesar?: StringFilter<"databarang"> | string
    kode_sat?: StringFilter<"databarang"> | string
    letak_barang?: StringFilter<"databarang"> | string
    dasar?: FloatFilter<"databarang"> | number
    h_beli?: FloatFilter<"databarang"> | number
    ralan?: FloatFilter<"databarang"> | number
    kelas1?: FloatFilter<"databarang"> | number
    kelas2?: FloatFilter<"databarang"> | number
    kelas3?: FloatFilter<"databarang"> | number
    utama?: FloatFilter<"databarang"> | number
    vip?: FloatFilter<"databarang"> | number
    vvip?: FloatFilter<"databarang"> | number
    beliluar?: FloatFilter<"databarang"> | number
    jualbebas?: FloatFilter<"databarang"> | number
    karyawan?: FloatFilter<"databarang"> | number
    stokminimal?: FloatFilter<"databarang"> | number
    kdjns?: StringFilter<"databarang"> | string
    isi?: FloatFilter<"databarang"> | number
    kapasitas?: FloatFilter<"databarang"> | number
    expire?: DateTimeFilter<"databarang"> | Date | string
    status?: EnumStatusBarangFilter<"databarang"> | $Enums.StatusBarang
    kode_industri?: StringFilter<"databarang"> | string
    kode_kategori?: StringFilter<"databarang"> | string
    kode_golongan?: StringFilter<"databarang"> | string
  }

  export type databarangOrderByWithRelationInput = {
    kode_brng?: SortOrder
    nama_brng?: SortOrder
    kode_satbesar?: SortOrder
    kode_sat?: SortOrder
    letak_barang?: SortOrder
    dasar?: SortOrder
    h_beli?: SortOrder
    ralan?: SortOrder
    kelas1?: SortOrder
    kelas2?: SortOrder
    kelas3?: SortOrder
    utama?: SortOrder
    vip?: SortOrder
    vvip?: SortOrder
    beliluar?: SortOrder
    jualbebas?: SortOrder
    karyawan?: SortOrder
    stokminimal?: SortOrder
    kdjns?: SortOrder
    isi?: SortOrder
    kapasitas?: SortOrder
    expire?: SortOrder
    status?: SortOrder
    kode_industri?: SortOrder
    kode_kategori?: SortOrder
    kode_golongan?: SortOrder
    _relevance?: databarangOrderByRelevanceInput
  }

  export type databarangWhereUniqueInput = Prisma.AtLeast<{
    kode_brng?: string
    AND?: databarangWhereInput | databarangWhereInput[]
    OR?: databarangWhereInput[]
    NOT?: databarangWhereInput | databarangWhereInput[]
    nama_brng?: StringFilter<"databarang"> | string
    kode_satbesar?: StringFilter<"databarang"> | string
    kode_sat?: StringFilter<"databarang"> | string
    letak_barang?: StringFilter<"databarang"> | string
    dasar?: FloatFilter<"databarang"> | number
    h_beli?: FloatFilter<"databarang"> | number
    ralan?: FloatFilter<"databarang"> | number
    kelas1?: FloatFilter<"databarang"> | number
    kelas2?: FloatFilter<"databarang"> | number
    kelas3?: FloatFilter<"databarang"> | number
    utama?: FloatFilter<"databarang"> | number
    vip?: FloatFilter<"databarang"> | number
    vvip?: FloatFilter<"databarang"> | number
    beliluar?: FloatFilter<"databarang"> | number
    jualbebas?: FloatFilter<"databarang"> | number
    karyawan?: FloatFilter<"databarang"> | number
    stokminimal?: FloatFilter<"databarang"> | number
    kdjns?: StringFilter<"databarang"> | string
    isi?: FloatFilter<"databarang"> | number
    kapasitas?: FloatFilter<"databarang"> | number
    expire?: DateTimeFilter<"databarang"> | Date | string
    status?: EnumStatusBarangFilter<"databarang"> | $Enums.StatusBarang
    kode_industri?: StringFilter<"databarang"> | string
    kode_kategori?: StringFilter<"databarang"> | string
    kode_golongan?: StringFilter<"databarang"> | string
  }, "kode_brng">

  export type databarangOrderByWithAggregationInput = {
    kode_brng?: SortOrder
    nama_brng?: SortOrder
    kode_satbesar?: SortOrder
    kode_sat?: SortOrder
    letak_barang?: SortOrder
    dasar?: SortOrder
    h_beli?: SortOrder
    ralan?: SortOrder
    kelas1?: SortOrder
    kelas2?: SortOrder
    kelas3?: SortOrder
    utama?: SortOrder
    vip?: SortOrder
    vvip?: SortOrder
    beliluar?: SortOrder
    jualbebas?: SortOrder
    karyawan?: SortOrder
    stokminimal?: SortOrder
    kdjns?: SortOrder
    isi?: SortOrder
    kapasitas?: SortOrder
    expire?: SortOrder
    status?: SortOrder
    kode_industri?: SortOrder
    kode_kategori?: SortOrder
    kode_golongan?: SortOrder
    _count?: databarangCountOrderByAggregateInput
    _avg?: databarangAvgOrderByAggregateInput
    _max?: databarangMaxOrderByAggregateInput
    _min?: databarangMinOrderByAggregateInput
    _sum?: databarangSumOrderByAggregateInput
  }

  export type databarangScalarWhereWithAggregatesInput = {
    AND?: databarangScalarWhereWithAggregatesInput | databarangScalarWhereWithAggregatesInput[]
    OR?: databarangScalarWhereWithAggregatesInput[]
    NOT?: databarangScalarWhereWithAggregatesInput | databarangScalarWhereWithAggregatesInput[]
    kode_brng?: StringWithAggregatesFilter<"databarang"> | string
    nama_brng?: StringWithAggregatesFilter<"databarang"> | string
    kode_satbesar?: StringWithAggregatesFilter<"databarang"> | string
    kode_sat?: StringWithAggregatesFilter<"databarang"> | string
    letak_barang?: StringWithAggregatesFilter<"databarang"> | string
    dasar?: FloatWithAggregatesFilter<"databarang"> | number
    h_beli?: FloatWithAggregatesFilter<"databarang"> | number
    ralan?: FloatWithAggregatesFilter<"databarang"> | number
    kelas1?: FloatWithAggregatesFilter<"databarang"> | number
    kelas2?: FloatWithAggregatesFilter<"databarang"> | number
    kelas3?: FloatWithAggregatesFilter<"databarang"> | number
    utama?: FloatWithAggregatesFilter<"databarang"> | number
    vip?: FloatWithAggregatesFilter<"databarang"> | number
    vvip?: FloatWithAggregatesFilter<"databarang"> | number
    beliluar?: FloatWithAggregatesFilter<"databarang"> | number
    jualbebas?: FloatWithAggregatesFilter<"databarang"> | number
    karyawan?: FloatWithAggregatesFilter<"databarang"> | number
    stokminimal?: FloatWithAggregatesFilter<"databarang"> | number
    kdjns?: StringWithAggregatesFilter<"databarang"> | string
    isi?: FloatWithAggregatesFilter<"databarang"> | number
    kapasitas?: FloatWithAggregatesFilter<"databarang"> | number
    expire?: DateTimeWithAggregatesFilter<"databarang"> | Date | string
    status?: EnumStatusBarangWithAggregatesFilter<"databarang"> | $Enums.StatusBarang
    kode_industri?: StringWithAggregatesFilter<"databarang"> | string
    kode_kategori?: StringWithAggregatesFilter<"databarang"> | string
    kode_golongan?: StringWithAggregatesFilter<"databarang"> | string
  }

  export type DataTriaseIgdWhereInput = {
    AND?: DataTriaseIgdWhereInput | DataTriaseIgdWhereInput[]
    OR?: DataTriaseIgdWhereInput[]
    NOT?: DataTriaseIgdWhereInput | DataTriaseIgdWhereInput[]
    no_rawat?: StringFilter<"DataTriaseIgd"> | string
    tgl_kunjungan?: DateTimeFilter<"DataTriaseIgd"> | Date | string
    cara_masuk?: EnumCaraMasukFilter<"DataTriaseIgd"> | $Enums.CaraMasuk
    alat_transportasi?: EnumAlatTransportasiFilter<"DataTriaseIgd"> | $Enums.AlatTransportasi
    alasan_kedatangan?: EnumAlasanKedatanganFilter<"DataTriaseIgd"> | $Enums.AlasanKedatangan
    keterangan_kedatangan?: StringFilter<"DataTriaseIgd"> | string
    kode_kasus?: StringFilter<"DataTriaseIgd"> | string
    tekanan_darah?: StringFilter<"DataTriaseIgd"> | string
    nadi?: StringFilter<"DataTriaseIgd"> | string
    pernapasan?: StringFilter<"DataTriaseIgd"> | string
    suhu?: StringFilter<"DataTriaseIgd"> | string
    saturasi_o2?: StringFilter<"DataTriaseIgd"> | string
    nyeri?: StringFilter<"DataTriaseIgd"> | string
  }

  export type DataTriaseIgdOrderByWithRelationInput = {
    no_rawat?: SortOrder
    tgl_kunjungan?: SortOrder
    cara_masuk?: SortOrder
    alat_transportasi?: SortOrder
    alasan_kedatangan?: SortOrder
    keterangan_kedatangan?: SortOrder
    kode_kasus?: SortOrder
    tekanan_darah?: SortOrder
    nadi?: SortOrder
    pernapasan?: SortOrder
    suhu?: SortOrder
    saturasi_o2?: SortOrder
    nyeri?: SortOrder
    _relevance?: DataTriaseIgdOrderByRelevanceInput
  }

  export type DataTriaseIgdWhereUniqueInput = Prisma.AtLeast<{
    no_rawat?: string
    AND?: DataTriaseIgdWhereInput | DataTriaseIgdWhereInput[]
    OR?: DataTriaseIgdWhereInput[]
    NOT?: DataTriaseIgdWhereInput | DataTriaseIgdWhereInput[]
    tgl_kunjungan?: DateTimeFilter<"DataTriaseIgd"> | Date | string
    cara_masuk?: EnumCaraMasukFilter<"DataTriaseIgd"> | $Enums.CaraMasuk
    alat_transportasi?: EnumAlatTransportasiFilter<"DataTriaseIgd"> | $Enums.AlatTransportasi
    alasan_kedatangan?: EnumAlasanKedatanganFilter<"DataTriaseIgd"> | $Enums.AlasanKedatangan
    keterangan_kedatangan?: StringFilter<"DataTriaseIgd"> | string
    kode_kasus?: StringFilter<"DataTriaseIgd"> | string
    tekanan_darah?: StringFilter<"DataTriaseIgd"> | string
    nadi?: StringFilter<"DataTriaseIgd"> | string
    pernapasan?: StringFilter<"DataTriaseIgd"> | string
    suhu?: StringFilter<"DataTriaseIgd"> | string
    saturasi_o2?: StringFilter<"DataTriaseIgd"> | string
    nyeri?: StringFilter<"DataTriaseIgd"> | string
  }, "no_rawat">

  export type DataTriaseIgdOrderByWithAggregationInput = {
    no_rawat?: SortOrder
    tgl_kunjungan?: SortOrder
    cara_masuk?: SortOrder
    alat_transportasi?: SortOrder
    alasan_kedatangan?: SortOrder
    keterangan_kedatangan?: SortOrder
    kode_kasus?: SortOrder
    tekanan_darah?: SortOrder
    nadi?: SortOrder
    pernapasan?: SortOrder
    suhu?: SortOrder
    saturasi_o2?: SortOrder
    nyeri?: SortOrder
    _count?: DataTriaseIgdCountOrderByAggregateInput
    _max?: DataTriaseIgdMaxOrderByAggregateInput
    _min?: DataTriaseIgdMinOrderByAggregateInput
  }

  export type DataTriaseIgdScalarWhereWithAggregatesInput = {
    AND?: DataTriaseIgdScalarWhereWithAggregatesInput | DataTriaseIgdScalarWhereWithAggregatesInput[]
    OR?: DataTriaseIgdScalarWhereWithAggregatesInput[]
    NOT?: DataTriaseIgdScalarWhereWithAggregatesInput | DataTriaseIgdScalarWhereWithAggregatesInput[]
    no_rawat?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
    tgl_kunjungan?: DateTimeWithAggregatesFilter<"DataTriaseIgd"> | Date | string
    cara_masuk?: EnumCaraMasukWithAggregatesFilter<"DataTriaseIgd"> | $Enums.CaraMasuk
    alat_transportasi?: EnumAlatTransportasiWithAggregatesFilter<"DataTriaseIgd"> | $Enums.AlatTransportasi
    alasan_kedatangan?: EnumAlasanKedatanganWithAggregatesFilter<"DataTriaseIgd"> | $Enums.AlasanKedatangan
    keterangan_kedatangan?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
    kode_kasus?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
    tekanan_darah?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
    nadi?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
    pernapasan?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
    suhu?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
    saturasi_o2?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
    nyeri?: StringWithAggregatesFilter<"DataTriaseIgd"> | string
  }

  export type DetailNotaInapWhereInput = {
    AND?: DetailNotaInapWhereInput | DetailNotaInapWhereInput[]
    OR?: DetailNotaInapWhereInput[]
    NOT?: DetailNotaInapWhereInput | DetailNotaInapWhereInput[]
    noRawat?: StringFilter<"DetailNotaInap"> | string
    namaBayar?: StringFilter<"DetailNotaInap"> | string
    besarPpn?: FloatFilter<"DetailNotaInap"> | number
    besarBayar?: FloatFilter<"DetailNotaInap"> | number
    regPeriksa?: XOR<RegPeriksaScalarRelationFilter, RegPeriksaWhereInput>
  }

  export type DetailNotaInapOrderByWithRelationInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarPpn?: SortOrder
    besarBayar?: SortOrder
    regPeriksa?: RegPeriksaOrderByWithRelationInput
    _relevance?: DetailNotaInapOrderByRelevanceInput
  }

  export type DetailNotaInapWhereUniqueInput = Prisma.AtLeast<{
    noRawat_namaBayar?: DetailNotaInapNoRawatNamaBayarCompoundUniqueInput
    AND?: DetailNotaInapWhereInput | DetailNotaInapWhereInput[]
    OR?: DetailNotaInapWhereInput[]
    NOT?: DetailNotaInapWhereInput | DetailNotaInapWhereInput[]
    noRawat?: StringFilter<"DetailNotaInap"> | string
    namaBayar?: StringFilter<"DetailNotaInap"> | string
    besarPpn?: FloatFilter<"DetailNotaInap"> | number
    besarBayar?: FloatFilter<"DetailNotaInap"> | number
    regPeriksa?: XOR<RegPeriksaScalarRelationFilter, RegPeriksaWhereInput>
  }, "noRawat_namaBayar">

  export type DetailNotaInapOrderByWithAggregationInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarPpn?: SortOrder
    besarBayar?: SortOrder
    _count?: DetailNotaInapCountOrderByAggregateInput
    _avg?: DetailNotaInapAvgOrderByAggregateInput
    _max?: DetailNotaInapMaxOrderByAggregateInput
    _min?: DetailNotaInapMinOrderByAggregateInput
    _sum?: DetailNotaInapSumOrderByAggregateInput
  }

  export type DetailNotaInapScalarWhereWithAggregatesInput = {
    AND?: DetailNotaInapScalarWhereWithAggregatesInput | DetailNotaInapScalarWhereWithAggregatesInput[]
    OR?: DetailNotaInapScalarWhereWithAggregatesInput[]
    NOT?: DetailNotaInapScalarWhereWithAggregatesInput | DetailNotaInapScalarWhereWithAggregatesInput[]
    noRawat?: StringWithAggregatesFilter<"DetailNotaInap"> | string
    namaBayar?: StringWithAggregatesFilter<"DetailNotaInap"> | string
    besarPpn?: FloatWithAggregatesFilter<"DetailNotaInap"> | number
    besarBayar?: FloatWithAggregatesFilter<"DetailNotaInap"> | number
  }

  export type DetailNotaJalanWhereInput = {
    AND?: DetailNotaJalanWhereInput | DetailNotaJalanWhereInput[]
    OR?: DetailNotaJalanWhereInput[]
    NOT?: DetailNotaJalanWhereInput | DetailNotaJalanWhereInput[]
    noRawat?: StringFilter<"DetailNotaJalan"> | string
    namaBayar?: StringFilter<"DetailNotaJalan"> | string
    besarppn?: FloatFilter<"DetailNotaJalan"> | number
    besarBayar?: FloatFilter<"DetailNotaJalan"> | number
    regPeriksa?: XOR<RegPeriksaScalarRelationFilter, RegPeriksaWhereInput>
  }

  export type DetailNotaJalanOrderByWithRelationInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarppn?: SortOrder
    besarBayar?: SortOrder
    regPeriksa?: RegPeriksaOrderByWithRelationInput
    _relevance?: DetailNotaJalanOrderByRelevanceInput
  }

  export type DetailNotaJalanWhereUniqueInput = Prisma.AtLeast<{
    noRawat_namaBayar?: DetailNotaJalanNoRawatNamaBayarCompoundUniqueInput
    AND?: DetailNotaJalanWhereInput | DetailNotaJalanWhereInput[]
    OR?: DetailNotaJalanWhereInput[]
    NOT?: DetailNotaJalanWhereInput | DetailNotaJalanWhereInput[]
    noRawat?: StringFilter<"DetailNotaJalan"> | string
    namaBayar?: StringFilter<"DetailNotaJalan"> | string
    besarppn?: FloatFilter<"DetailNotaJalan"> | number
    besarBayar?: FloatFilter<"DetailNotaJalan"> | number
    regPeriksa?: XOR<RegPeriksaScalarRelationFilter, RegPeriksaWhereInput>
  }, "noRawat_namaBayar">

  export type DetailNotaJalanOrderByWithAggregationInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarppn?: SortOrder
    besarBayar?: SortOrder
    _count?: DetailNotaJalanCountOrderByAggregateInput
    _avg?: DetailNotaJalanAvgOrderByAggregateInput
    _max?: DetailNotaJalanMaxOrderByAggregateInput
    _min?: DetailNotaJalanMinOrderByAggregateInput
    _sum?: DetailNotaJalanSumOrderByAggregateInput
  }

  export type DetailNotaJalanScalarWhereWithAggregatesInput = {
    AND?: DetailNotaJalanScalarWhereWithAggregatesInput | DetailNotaJalanScalarWhereWithAggregatesInput[]
    OR?: DetailNotaJalanScalarWhereWithAggregatesInput[]
    NOT?: DetailNotaJalanScalarWhereWithAggregatesInput | DetailNotaJalanScalarWhereWithAggregatesInput[]
    noRawat?: StringWithAggregatesFilter<"DetailNotaJalan"> | string
    namaBayar?: StringWithAggregatesFilter<"DetailNotaJalan"> | string
    besarppn?: FloatWithAggregatesFilter<"DetailNotaJalan"> | number
    besarBayar?: FloatWithAggregatesFilter<"DetailNotaJalan"> | number
  }

  export type dokterWhereInput = {
    AND?: dokterWhereInput | dokterWhereInput[]
    OR?: dokterWhereInput[]
    NOT?: dokterWhereInput | dokterWhereInput[]
    kd_dokter?: StringFilter<"dokter"> | string
    nm_dokter?: StringFilter<"dokter"> | string
    jk?: EnumJenisKelaminFilter<"dokter"> | $Enums.JenisKelamin
    tmp_lahir?: StringFilter<"dokter"> | string
    tgl_lahir?: DateTimeFilter<"dokter"> | Date | string
    gol_drh?: EnumGolonganDarahFilter<"dokter"> | $Enums.GolonganDarah
    agama?: StringFilter<"dokter"> | string
    almt_tgl?: StringFilter<"dokter"> | string
    no_telp?: StringFilter<"dokter"> | string
    email?: StringFilter<"dokter"> | string
    stts_nikah?: EnumStatusNikahFilter<"dokter"> | $Enums.StatusNikah
    kd_sps?: StringFilter<"dokter"> | string
    alumni?: StringFilter<"dokter"> | string
    no_ijn_praktek?: StringFilter<"dokter"> | string
    status?: EnumStatusDokterFilter<"dokter"> | $Enums.StatusDokter
  }

  export type dokterOrderByWithRelationInput = {
    kd_dokter?: SortOrder
    nm_dokter?: SortOrder
    jk?: SortOrder
    tmp_lahir?: SortOrder
    tgl_lahir?: SortOrder
    gol_drh?: SortOrder
    agama?: SortOrder
    almt_tgl?: SortOrder
    no_telp?: SortOrder
    email?: SortOrder
    stts_nikah?: SortOrder
    kd_sps?: SortOrder
    alumni?: SortOrder
    no_ijn_praktek?: SortOrder
    status?: SortOrder
    _relevance?: dokterOrderByRelevanceInput
  }

  export type dokterWhereUniqueInput = Prisma.AtLeast<{
    kd_dokter?: string
    AND?: dokterWhereInput | dokterWhereInput[]
    OR?: dokterWhereInput[]
    NOT?: dokterWhereInput | dokterWhereInput[]
    nm_dokter?: StringFilter<"dokter"> | string
    jk?: EnumJenisKelaminFilter<"dokter"> | $Enums.JenisKelamin
    tmp_lahir?: StringFilter<"dokter"> | string
    tgl_lahir?: DateTimeFilter<"dokter"> | Date | string
    gol_drh?: EnumGolonganDarahFilter<"dokter"> | $Enums.GolonganDarah
    agama?: StringFilter<"dokter"> | string
    almt_tgl?: StringFilter<"dokter"> | string
    no_telp?: StringFilter<"dokter"> | string
    email?: StringFilter<"dokter"> | string
    stts_nikah?: EnumStatusNikahFilter<"dokter"> | $Enums.StatusNikah
    kd_sps?: StringFilter<"dokter"> | string
    alumni?: StringFilter<"dokter"> | string
    no_ijn_praktek?: StringFilter<"dokter"> | string
    status?: EnumStatusDokterFilter<"dokter"> | $Enums.StatusDokter
  }, "kd_dokter">

  export type dokterOrderByWithAggregationInput = {
    kd_dokter?: SortOrder
    nm_dokter?: SortOrder
    jk?: SortOrder
    tmp_lahir?: SortOrder
    tgl_lahir?: SortOrder
    gol_drh?: SortOrder
    agama?: SortOrder
    almt_tgl?: SortOrder
    no_telp?: SortOrder
    email?: SortOrder
    stts_nikah?: SortOrder
    kd_sps?: SortOrder
    alumni?: SortOrder
    no_ijn_praktek?: SortOrder
    status?: SortOrder
    _count?: dokterCountOrderByAggregateInput
    _max?: dokterMaxOrderByAggregateInput
    _min?: dokterMinOrderByAggregateInput
  }

  export type dokterScalarWhereWithAggregatesInput = {
    AND?: dokterScalarWhereWithAggregatesInput | dokterScalarWhereWithAggregatesInput[]
    OR?: dokterScalarWhereWithAggregatesInput[]
    NOT?: dokterScalarWhereWithAggregatesInput | dokterScalarWhereWithAggregatesInput[]
    kd_dokter?: StringWithAggregatesFilter<"dokter"> | string
    nm_dokter?: StringWithAggregatesFilter<"dokter"> | string
    jk?: EnumJenisKelaminWithAggregatesFilter<"dokter"> | $Enums.JenisKelamin
    tmp_lahir?: StringWithAggregatesFilter<"dokter"> | string
    tgl_lahir?: DateTimeWithAggregatesFilter<"dokter"> | Date | string
    gol_drh?: EnumGolonganDarahWithAggregatesFilter<"dokter"> | $Enums.GolonganDarah
    agama?: StringWithAggregatesFilter<"dokter"> | string
    almt_tgl?: StringWithAggregatesFilter<"dokter"> | string
    no_telp?: StringWithAggregatesFilter<"dokter"> | string
    email?: StringWithAggregatesFilter<"dokter"> | string
    stts_nikah?: EnumStatusNikahWithAggregatesFilter<"dokter"> | $Enums.StatusNikah
    kd_sps?: StringWithAggregatesFilter<"dokter"> | string
    alumni?: StringWithAggregatesFilter<"dokter"> | string
    no_ijn_praktek?: StringWithAggregatesFilter<"dokter"> | string
    status?: EnumStatusDokterWithAggregatesFilter<"dokter"> | $Enums.StatusDokter
  }

  export type KamarWhereInput = {
    AND?: KamarWhereInput | KamarWhereInput[]
    OR?: KamarWhereInput[]
    NOT?: KamarWhereInput | KamarWhereInput[]
    kdKamar?: StringFilter<"Kamar"> | string
    kdBangsal?: StringFilter<"Kamar"> | string
    tarifKamar?: FloatFilter<"Kamar"> | number
    status?: EnumStatusKamarFilter<"Kamar"> | $Enums.StatusKamar
    kelas?: EnumKelasKamarFilter<"Kamar"> | $Enums.KelasKamar
    statusData?: EnumStatusDataFilter<"Kamar"> | $Enums.StatusData
  }

  export type KamarOrderByWithRelationInput = {
    kdKamar?: SortOrder
    kdBangsal?: SortOrder
    tarifKamar?: SortOrder
    status?: SortOrder
    kelas?: SortOrder
    statusData?: SortOrder
    _relevance?: KamarOrderByRelevanceInput
  }

  export type KamarWhereUniqueInput = Prisma.AtLeast<{
    kdKamar?: string
    AND?: KamarWhereInput | KamarWhereInput[]
    OR?: KamarWhereInput[]
    NOT?: KamarWhereInput | KamarWhereInput[]
    kdBangsal?: StringFilter<"Kamar"> | string
    tarifKamar?: FloatFilter<"Kamar"> | number
    status?: EnumStatusKamarFilter<"Kamar"> | $Enums.StatusKamar
    kelas?: EnumKelasKamarFilter<"Kamar"> | $Enums.KelasKamar
    statusData?: EnumStatusDataFilter<"Kamar"> | $Enums.StatusData
  }, "kdKamar">

  export type KamarOrderByWithAggregationInput = {
    kdKamar?: SortOrder
    kdBangsal?: SortOrder
    tarifKamar?: SortOrder
    status?: SortOrder
    kelas?: SortOrder
    statusData?: SortOrder
    _count?: KamarCountOrderByAggregateInput
    _avg?: KamarAvgOrderByAggregateInput
    _max?: KamarMaxOrderByAggregateInput
    _min?: KamarMinOrderByAggregateInput
    _sum?: KamarSumOrderByAggregateInput
  }

  export type KamarScalarWhereWithAggregatesInput = {
    AND?: KamarScalarWhereWithAggregatesInput | KamarScalarWhereWithAggregatesInput[]
    OR?: KamarScalarWhereWithAggregatesInput[]
    NOT?: KamarScalarWhereWithAggregatesInput | KamarScalarWhereWithAggregatesInput[]
    kdKamar?: StringWithAggregatesFilter<"Kamar"> | string
    kdBangsal?: StringWithAggregatesFilter<"Kamar"> | string
    tarifKamar?: FloatWithAggregatesFilter<"Kamar"> | number
    status?: EnumStatusKamarWithAggregatesFilter<"Kamar"> | $Enums.StatusKamar
    kelas?: EnumKelasKamarWithAggregatesFilter<"Kamar"> | $Enums.KelasKamar
    statusData?: EnumStatusDataWithAggregatesFilter<"Kamar"> | $Enums.StatusData
  }

  export type OperasiWhereInput = {
    AND?: OperasiWhereInput | OperasiWhereInput[]
    OR?: OperasiWhereInput[]
    NOT?: OperasiWhereInput | OperasiWhereInput[]
    no_rawat?: StringFilter<"Operasi"> | string
    tgl_operasi?: DateTimeFilter<"Operasi"> | Date | string
    jenis_anasthesi?: StringNullableFilter<"Operasi"> | string | null
    kategori?: StringNullableFilter<"Operasi"> | string | null
    operator1?: StringFilter<"Operasi"> | string
    operator2?: StringNullableFilter<"Operasi"> | string | null
    operator3?: StringNullableFilter<"Operasi"> | string | null
    asisten_operator1?: StringNullableFilter<"Operasi"> | string | null
    asisten_operator2?: StringNullableFilter<"Operasi"> | string | null
    asisten_operator3?: StringNullableFilter<"Operasi"> | string | null
    instrumen?: StringNullableFilter<"Operasi"> | string | null
    dokter_anak?: StringNullableFilter<"Operasi"> | string | null
    perawaat_resusitas?: StringNullableFilter<"Operasi"> | string | null
    dokter_anestesi?: StringNullableFilter<"Operasi"> | string | null
    asisten_anestesi?: StringNullableFilter<"Operasi"> | string | null
    asisten_anestesi2?: StringNullableFilter<"Operasi"> | string | null
    bidan?: StringNullableFilter<"Operasi"> | string | null
    bidan2?: StringNullableFilter<"Operasi"> | string | null
    bidan3?: StringNullableFilter<"Operasi"> | string | null
    perawat_luar?: StringNullableFilter<"Operasi"> | string | null
    omloop?: StringNullableFilter<"Operasi"> | string | null
    omloop2?: StringNullableFilter<"Operasi"> | string | null
    omloop3?: StringNullableFilter<"Operasi"> | string | null
    omloop4?: StringNullableFilter<"Operasi"> | string | null
    omloop5?: StringNullableFilter<"Operasi"> | string | null
    dokter_pjanak?: StringNullableFilter<"Operasi"> | string | null
    dokter_umum?: StringNullableFilter<"Operasi"> | string | null
    kode_paket?: StringFilter<"Operasi"> | string
    biayaoperator1?: FloatNullableFilter<"Operasi"> | number | null
    biayaoperator2?: FloatNullableFilter<"Operasi"> | number | null
    biayaoperator3?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_operator1?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_operator2?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_operator3?: FloatNullableFilter<"Operasi"> | number | null
    biayainstrumen?: FloatNullableFilter<"Operasi"> | number | null
    biayadokter_anak?: FloatNullableFilter<"Operasi"> | number | null
    biayaperawaat_resusitas?: FloatNullableFilter<"Operasi"> | number | null
    biayadokter_anestesi?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_anestesi?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_anestesi2?: FloatNullableFilter<"Operasi"> | number | null
    biayabidan?: FloatNullableFilter<"Operasi"> | number | null
    biayabidan2?: FloatNullableFilter<"Operasi"> | number | null
    biayabidan3?: FloatNullableFilter<"Operasi"> | number | null
    biayaperawat_luar?: FloatNullableFilter<"Operasi"> | number | null
    biayaalat?: FloatNullableFilter<"Operasi"> | number | null
    biayasewaok?: FloatNullableFilter<"Operasi"> | number | null
    akomodasi?: FloatNullableFilter<"Operasi"> | number | null
    bagian_rs?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop2?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop3?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop4?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop5?: FloatNullableFilter<"Operasi"> | number | null
    biayasarpras?: FloatNullableFilter<"Operasi"> | number | null
    biaya_dokter_pjanak?: FloatNullableFilter<"Operasi"> | number | null
    biaya_dokter_umum?: FloatNullableFilter<"Operasi"> | number | null
    status?: StringNullableFilter<"Operasi"> | string | null
  }

  export type OperasiOrderByWithRelationInput = {
    no_rawat?: SortOrder
    tgl_operasi?: SortOrder
    jenis_anasthesi?: SortOrderInput | SortOrder
    kategori?: SortOrderInput | SortOrder
    operator1?: SortOrder
    operator2?: SortOrderInput | SortOrder
    operator3?: SortOrderInput | SortOrder
    asisten_operator1?: SortOrderInput | SortOrder
    asisten_operator2?: SortOrderInput | SortOrder
    asisten_operator3?: SortOrderInput | SortOrder
    instrumen?: SortOrderInput | SortOrder
    dokter_anak?: SortOrderInput | SortOrder
    perawaat_resusitas?: SortOrderInput | SortOrder
    dokter_anestesi?: SortOrderInput | SortOrder
    asisten_anestesi?: SortOrderInput | SortOrder
    asisten_anestesi2?: SortOrderInput | SortOrder
    bidan?: SortOrderInput | SortOrder
    bidan2?: SortOrderInput | SortOrder
    bidan3?: SortOrderInput | SortOrder
    perawat_luar?: SortOrderInput | SortOrder
    omloop?: SortOrderInput | SortOrder
    omloop2?: SortOrderInput | SortOrder
    omloop3?: SortOrderInput | SortOrder
    omloop4?: SortOrderInput | SortOrder
    omloop5?: SortOrderInput | SortOrder
    dokter_pjanak?: SortOrderInput | SortOrder
    dokter_umum?: SortOrderInput | SortOrder
    kode_paket?: SortOrder
    biayaoperator1?: SortOrderInput | SortOrder
    biayaoperator2?: SortOrderInput | SortOrder
    biayaoperator3?: SortOrderInput | SortOrder
    biayaasisten_operator1?: SortOrderInput | SortOrder
    biayaasisten_operator2?: SortOrderInput | SortOrder
    biayaasisten_operator3?: SortOrderInput | SortOrder
    biayainstrumen?: SortOrderInput | SortOrder
    biayadokter_anak?: SortOrderInput | SortOrder
    biayaperawaat_resusitas?: SortOrderInput | SortOrder
    biayadokter_anestesi?: SortOrderInput | SortOrder
    biayaasisten_anestesi?: SortOrderInput | SortOrder
    biayaasisten_anestesi2?: SortOrderInput | SortOrder
    biayabidan?: SortOrderInput | SortOrder
    biayabidan2?: SortOrderInput | SortOrder
    biayabidan3?: SortOrderInput | SortOrder
    biayaperawat_luar?: SortOrderInput | SortOrder
    biayaalat?: SortOrderInput | SortOrder
    biayasewaok?: SortOrderInput | SortOrder
    akomodasi?: SortOrderInput | SortOrder
    bagian_rs?: SortOrderInput | SortOrder
    biaya_omloop?: SortOrderInput | SortOrder
    biaya_omloop2?: SortOrderInput | SortOrder
    biaya_omloop3?: SortOrderInput | SortOrder
    biaya_omloop4?: SortOrderInput | SortOrder
    biaya_omloop5?: SortOrderInput | SortOrder
    biayasarpras?: SortOrderInput | SortOrder
    biaya_dokter_pjanak?: SortOrderInput | SortOrder
    biaya_dokter_umum?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    _relevance?: OperasiOrderByRelevanceInput
  }

  export type OperasiWhereUniqueInput = Prisma.AtLeast<{
    no_rawat_tgl_operasi_kode_paket?: OperasiNo_rawatTgl_operasiKode_paketCompoundUniqueInput
    AND?: OperasiWhereInput | OperasiWhereInput[]
    OR?: OperasiWhereInput[]
    NOT?: OperasiWhereInput | OperasiWhereInput[]
    no_rawat?: StringFilter<"Operasi"> | string
    tgl_operasi?: DateTimeFilter<"Operasi"> | Date | string
    jenis_anasthesi?: StringNullableFilter<"Operasi"> | string | null
    kategori?: StringNullableFilter<"Operasi"> | string | null
    operator1?: StringFilter<"Operasi"> | string
    operator2?: StringNullableFilter<"Operasi"> | string | null
    operator3?: StringNullableFilter<"Operasi"> | string | null
    asisten_operator1?: StringNullableFilter<"Operasi"> | string | null
    asisten_operator2?: StringNullableFilter<"Operasi"> | string | null
    asisten_operator3?: StringNullableFilter<"Operasi"> | string | null
    instrumen?: StringNullableFilter<"Operasi"> | string | null
    dokter_anak?: StringNullableFilter<"Operasi"> | string | null
    perawaat_resusitas?: StringNullableFilter<"Operasi"> | string | null
    dokter_anestesi?: StringNullableFilter<"Operasi"> | string | null
    asisten_anestesi?: StringNullableFilter<"Operasi"> | string | null
    asisten_anestesi2?: StringNullableFilter<"Operasi"> | string | null
    bidan?: StringNullableFilter<"Operasi"> | string | null
    bidan2?: StringNullableFilter<"Operasi"> | string | null
    bidan3?: StringNullableFilter<"Operasi"> | string | null
    perawat_luar?: StringNullableFilter<"Operasi"> | string | null
    omloop?: StringNullableFilter<"Operasi"> | string | null
    omloop2?: StringNullableFilter<"Operasi"> | string | null
    omloop3?: StringNullableFilter<"Operasi"> | string | null
    omloop4?: StringNullableFilter<"Operasi"> | string | null
    omloop5?: StringNullableFilter<"Operasi"> | string | null
    dokter_pjanak?: StringNullableFilter<"Operasi"> | string | null
    dokter_umum?: StringNullableFilter<"Operasi"> | string | null
    kode_paket?: StringFilter<"Operasi"> | string
    biayaoperator1?: FloatNullableFilter<"Operasi"> | number | null
    biayaoperator2?: FloatNullableFilter<"Operasi"> | number | null
    biayaoperator3?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_operator1?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_operator2?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_operator3?: FloatNullableFilter<"Operasi"> | number | null
    biayainstrumen?: FloatNullableFilter<"Operasi"> | number | null
    biayadokter_anak?: FloatNullableFilter<"Operasi"> | number | null
    biayaperawaat_resusitas?: FloatNullableFilter<"Operasi"> | number | null
    biayadokter_anestesi?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_anestesi?: FloatNullableFilter<"Operasi"> | number | null
    biayaasisten_anestesi2?: FloatNullableFilter<"Operasi"> | number | null
    biayabidan?: FloatNullableFilter<"Operasi"> | number | null
    biayabidan2?: FloatNullableFilter<"Operasi"> | number | null
    biayabidan3?: FloatNullableFilter<"Operasi"> | number | null
    biayaperawat_luar?: FloatNullableFilter<"Operasi"> | number | null
    biayaalat?: FloatNullableFilter<"Operasi"> | number | null
    biayasewaok?: FloatNullableFilter<"Operasi"> | number | null
    akomodasi?: FloatNullableFilter<"Operasi"> | number | null
    bagian_rs?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop2?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop3?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop4?: FloatNullableFilter<"Operasi"> | number | null
    biaya_omloop5?: FloatNullableFilter<"Operasi"> | number | null
    biayasarpras?: FloatNullableFilter<"Operasi"> | number | null
    biaya_dokter_pjanak?: FloatNullableFilter<"Operasi"> | number | null
    biaya_dokter_umum?: FloatNullableFilter<"Operasi"> | number | null
    status?: StringNullableFilter<"Operasi"> | string | null
  }, "no_rawat_tgl_operasi_kode_paket">

  export type OperasiOrderByWithAggregationInput = {
    no_rawat?: SortOrder
    tgl_operasi?: SortOrder
    jenis_anasthesi?: SortOrderInput | SortOrder
    kategori?: SortOrderInput | SortOrder
    operator1?: SortOrder
    operator2?: SortOrderInput | SortOrder
    operator3?: SortOrderInput | SortOrder
    asisten_operator1?: SortOrderInput | SortOrder
    asisten_operator2?: SortOrderInput | SortOrder
    asisten_operator3?: SortOrderInput | SortOrder
    instrumen?: SortOrderInput | SortOrder
    dokter_anak?: SortOrderInput | SortOrder
    perawaat_resusitas?: SortOrderInput | SortOrder
    dokter_anestesi?: SortOrderInput | SortOrder
    asisten_anestesi?: SortOrderInput | SortOrder
    asisten_anestesi2?: SortOrderInput | SortOrder
    bidan?: SortOrderInput | SortOrder
    bidan2?: SortOrderInput | SortOrder
    bidan3?: SortOrderInput | SortOrder
    perawat_luar?: SortOrderInput | SortOrder
    omloop?: SortOrderInput | SortOrder
    omloop2?: SortOrderInput | SortOrder
    omloop3?: SortOrderInput | SortOrder
    omloop4?: SortOrderInput | SortOrder
    omloop5?: SortOrderInput | SortOrder
    dokter_pjanak?: SortOrderInput | SortOrder
    dokter_umum?: SortOrderInput | SortOrder
    kode_paket?: SortOrder
    biayaoperator1?: SortOrderInput | SortOrder
    biayaoperator2?: SortOrderInput | SortOrder
    biayaoperator3?: SortOrderInput | SortOrder
    biayaasisten_operator1?: SortOrderInput | SortOrder
    biayaasisten_operator2?: SortOrderInput | SortOrder
    biayaasisten_operator3?: SortOrderInput | SortOrder
    biayainstrumen?: SortOrderInput | SortOrder
    biayadokter_anak?: SortOrderInput | SortOrder
    biayaperawaat_resusitas?: SortOrderInput | SortOrder
    biayadokter_anestesi?: SortOrderInput | SortOrder
    biayaasisten_anestesi?: SortOrderInput | SortOrder
    biayaasisten_anestesi2?: SortOrderInput | SortOrder
    biayabidan?: SortOrderInput | SortOrder
    biayabidan2?: SortOrderInput | SortOrder
    biayabidan3?: SortOrderInput | SortOrder
    biayaperawat_luar?: SortOrderInput | SortOrder
    biayaalat?: SortOrderInput | SortOrder
    biayasewaok?: SortOrderInput | SortOrder
    akomodasi?: SortOrderInput | SortOrder
    bagian_rs?: SortOrderInput | SortOrder
    biaya_omloop?: SortOrderInput | SortOrder
    biaya_omloop2?: SortOrderInput | SortOrder
    biaya_omloop3?: SortOrderInput | SortOrder
    biaya_omloop4?: SortOrderInput | SortOrder
    biaya_omloop5?: SortOrderInput | SortOrder
    biayasarpras?: SortOrderInput | SortOrder
    biaya_dokter_pjanak?: SortOrderInput | SortOrder
    biaya_dokter_umum?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    _count?: OperasiCountOrderByAggregateInput
    _avg?: OperasiAvgOrderByAggregateInput
    _max?: OperasiMaxOrderByAggregateInput
    _min?: OperasiMinOrderByAggregateInput
    _sum?: OperasiSumOrderByAggregateInput
  }

  export type OperasiScalarWhereWithAggregatesInput = {
    AND?: OperasiScalarWhereWithAggregatesInput | OperasiScalarWhereWithAggregatesInput[]
    OR?: OperasiScalarWhereWithAggregatesInput[]
    NOT?: OperasiScalarWhereWithAggregatesInput | OperasiScalarWhereWithAggregatesInput[]
    no_rawat?: StringWithAggregatesFilter<"Operasi"> | string
    tgl_operasi?: DateTimeWithAggregatesFilter<"Operasi"> | Date | string
    jenis_anasthesi?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    kategori?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    operator1?: StringWithAggregatesFilter<"Operasi"> | string
    operator2?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    operator3?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    asisten_operator1?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    asisten_operator2?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    asisten_operator3?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    instrumen?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    dokter_anak?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    perawaat_resusitas?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    dokter_anestesi?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    asisten_anestesi?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    asisten_anestesi2?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    bidan?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    bidan2?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    bidan3?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    perawat_luar?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    omloop?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    omloop2?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    omloop3?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    omloop4?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    omloop5?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    dokter_pjanak?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    dokter_umum?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
    kode_paket?: StringWithAggregatesFilter<"Operasi"> | string
    biayaoperator1?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaoperator2?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaoperator3?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaasisten_operator1?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaasisten_operator2?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaasisten_operator3?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayainstrumen?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayadokter_anak?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaperawaat_resusitas?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayadokter_anestesi?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaasisten_anestesi?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaasisten_anestesi2?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayabidan?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayabidan2?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayabidan3?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaperawat_luar?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayaalat?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayasewaok?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    akomodasi?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    bagian_rs?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biaya_omloop?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biaya_omloop2?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biaya_omloop3?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biaya_omloop4?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biaya_omloop5?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biayasarpras?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biaya_dokter_pjanak?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    biaya_dokter_umum?: FloatNullableWithAggregatesFilter<"Operasi"> | number | null
    status?: StringNullableWithAggregatesFilter<"Operasi"> | string | null
  }

  export type OpnameWhereInput = {
    AND?: OpnameWhereInput | OpnameWhereInput[]
    OR?: OpnameWhereInput[]
    NOT?: OpnameWhereInput | OpnameWhereInput[]
    kode_brng?: StringFilter<"Opname"> | string
    h_beli?: FloatNullableFilter<"Opname"> | number | null
    tanggal?: DateTimeFilter<"Opname"> | Date | string
    stok?: FloatNullableFilter<"Opname"> | number | null
    real?: FloatNullableFilter<"Opname"> | number | null
    selisih?: FloatNullableFilter<"Opname"> | number | null
    nomihilang?: FloatNullableFilter<"Opname"> | number | null
    lebih?: FloatNullableFilter<"Opname"> | number | null
    nomilebih?: FloatNullableFilter<"Opname"> | number | null
    keterangan?: StringNullableFilter<"Opname"> | string | null
    kd_bangsal?: StringFilter<"Opname"> | string
    no_batch?: StringFilter<"Opname"> | string
    no_faktur?: StringFilter<"Opname"> | string
  }

  export type OpnameOrderByWithRelationInput = {
    kode_brng?: SortOrder
    h_beli?: SortOrderInput | SortOrder
    tanggal?: SortOrder
    stok?: SortOrderInput | SortOrder
    real?: SortOrderInput | SortOrder
    selisih?: SortOrderInput | SortOrder
    nomihilang?: SortOrderInput | SortOrder
    lebih?: SortOrderInput | SortOrder
    nomilebih?: SortOrderInput | SortOrder
    keterangan?: SortOrderInput | SortOrder
    kd_bangsal?: SortOrder
    no_batch?: SortOrder
    no_faktur?: SortOrder
    _relevance?: OpnameOrderByRelevanceInput
  }

  export type OpnameWhereUniqueInput = Prisma.AtLeast<{
    kode_brng_tanggal_kd_bangsal_no_batch_no_faktur?: OpnameKode_brngTanggalKd_bangsalNo_batchNo_fakturCompoundUniqueInput
    AND?: OpnameWhereInput | OpnameWhereInput[]
    OR?: OpnameWhereInput[]
    NOT?: OpnameWhereInput | OpnameWhereInput[]
    kode_brng?: StringFilter<"Opname"> | string
    h_beli?: FloatNullableFilter<"Opname"> | number | null
    tanggal?: DateTimeFilter<"Opname"> | Date | string
    stok?: FloatNullableFilter<"Opname"> | number | null
    real?: FloatNullableFilter<"Opname"> | number | null
    selisih?: FloatNullableFilter<"Opname"> | number | null
    nomihilang?: FloatNullableFilter<"Opname"> | number | null
    lebih?: FloatNullableFilter<"Opname"> | number | null
    nomilebih?: FloatNullableFilter<"Opname"> | number | null
    keterangan?: StringNullableFilter<"Opname"> | string | null
    kd_bangsal?: StringFilter<"Opname"> | string
    no_batch?: StringFilter<"Opname"> | string
    no_faktur?: StringFilter<"Opname"> | string
  }, "kode_brng_tanggal_kd_bangsal_no_batch_no_faktur">

  export type OpnameOrderByWithAggregationInput = {
    kode_brng?: SortOrder
    h_beli?: SortOrderInput | SortOrder
    tanggal?: SortOrder
    stok?: SortOrderInput | SortOrder
    real?: SortOrderInput | SortOrder
    selisih?: SortOrderInput | SortOrder
    nomihilang?: SortOrderInput | SortOrder
    lebih?: SortOrderInput | SortOrder
    nomilebih?: SortOrderInput | SortOrder
    keterangan?: SortOrderInput | SortOrder
    kd_bangsal?: SortOrder
    no_batch?: SortOrder
    no_faktur?: SortOrder
    _count?: OpnameCountOrderByAggregateInput
    _avg?: OpnameAvgOrderByAggregateInput
    _max?: OpnameMaxOrderByAggregateInput
    _min?: OpnameMinOrderByAggregateInput
    _sum?: OpnameSumOrderByAggregateInput
  }

  export type OpnameScalarWhereWithAggregatesInput = {
    AND?: OpnameScalarWhereWithAggregatesInput | OpnameScalarWhereWithAggregatesInput[]
    OR?: OpnameScalarWhereWithAggregatesInput[]
    NOT?: OpnameScalarWhereWithAggregatesInput | OpnameScalarWhereWithAggregatesInput[]
    kode_brng?: StringWithAggregatesFilter<"Opname"> | string
    h_beli?: FloatNullableWithAggregatesFilter<"Opname"> | number | null
    tanggal?: DateTimeWithAggregatesFilter<"Opname"> | Date | string
    stok?: FloatNullableWithAggregatesFilter<"Opname"> | number | null
    real?: FloatNullableWithAggregatesFilter<"Opname"> | number | null
    selisih?: FloatNullableWithAggregatesFilter<"Opname"> | number | null
    nomihilang?: FloatNullableWithAggregatesFilter<"Opname"> | number | null
    lebih?: FloatNullableWithAggregatesFilter<"Opname"> | number | null
    nomilebih?: FloatNullableWithAggregatesFilter<"Opname"> | number | null
    keterangan?: StringNullableWithAggregatesFilter<"Opname"> | string | null
    kd_bangsal?: StringWithAggregatesFilter<"Opname"> | string
    no_batch?: StringWithAggregatesFilter<"Opname"> | string
    no_faktur?: StringWithAggregatesFilter<"Opname"> | string
  }

  export type PeriksaLabWhereInput = {
    AND?: PeriksaLabWhereInput | PeriksaLabWhereInput[]
    OR?: PeriksaLabWhereInput[]
    NOT?: PeriksaLabWhereInput | PeriksaLabWhereInput[]
    no_rawat?: StringFilter<"PeriksaLab"> | string
    nip?: StringNullableFilter<"PeriksaLab"> | string | null
    kd_jenis_prw?: StringFilter<"PeriksaLab"> | string
    tgl_periksa?: DateTimeFilter<"PeriksaLab"> | Date | string
    jam?: DateTimeFilter<"PeriksaLab"> | Date | string
    dokter_perujuk?: StringNullableFilter<"PeriksaLab"> | string | null
    bagian_rs?: FloatNullableFilter<"PeriksaLab"> | number | null
    bhp?: FloatNullableFilter<"PeriksaLab"> | number | null
    tarif_perujuk?: FloatNullableFilter<"PeriksaLab"> | number | null
    tarif_tindakan_dokter?: FloatNullableFilter<"PeriksaLab"> | number | null
    tarif_tindakan_petugas?: FloatNullableFilter<"PeriksaLab"> | number | null
    kso?: FloatNullableFilter<"PeriksaLab"> | number | null
    menejemen?: FloatNullableFilter<"PeriksaLab"> | number | null
    biaya?: FloatNullableFilter<"PeriksaLab"> | number | null
    kd_dokter?: StringNullableFilter<"PeriksaLab"> | string | null
    status?: EnumStatusPeriksaLabNullableFilter<"PeriksaLab"> | $Enums.StatusPeriksaLab | null
    kategori?: EnumKategoriPeriksaLabNullableFilter<"PeriksaLab"> | $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabOrderByWithRelationInput = {
    no_rawat?: SortOrder
    nip?: SortOrderInput | SortOrder
    kd_jenis_prw?: SortOrder
    tgl_periksa?: SortOrder
    jam?: SortOrder
    dokter_perujuk?: SortOrderInput | SortOrder
    bagian_rs?: SortOrderInput | SortOrder
    bhp?: SortOrderInput | SortOrder
    tarif_perujuk?: SortOrderInput | SortOrder
    tarif_tindakan_dokter?: SortOrderInput | SortOrder
    tarif_tindakan_petugas?: SortOrderInput | SortOrder
    kso?: SortOrderInput | SortOrder
    menejemen?: SortOrderInput | SortOrder
    biaya?: SortOrderInput | SortOrder
    kd_dokter?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    kategori?: SortOrderInput | SortOrder
    _relevance?: PeriksaLabOrderByRelevanceInput
  }

  export type PeriksaLabWhereUniqueInput = Prisma.AtLeast<{
    no_rawat_kd_jenis_prw_tgl_periksa_jam?: PeriksaLabNo_rawatKd_jenis_prwTgl_periksaJamCompoundUniqueInput
    AND?: PeriksaLabWhereInput | PeriksaLabWhereInput[]
    OR?: PeriksaLabWhereInput[]
    NOT?: PeriksaLabWhereInput | PeriksaLabWhereInput[]
    no_rawat?: StringFilter<"PeriksaLab"> | string
    nip?: StringNullableFilter<"PeriksaLab"> | string | null
    kd_jenis_prw?: StringFilter<"PeriksaLab"> | string
    tgl_periksa?: DateTimeFilter<"PeriksaLab"> | Date | string
    jam?: DateTimeFilter<"PeriksaLab"> | Date | string
    dokter_perujuk?: StringNullableFilter<"PeriksaLab"> | string | null
    bagian_rs?: FloatNullableFilter<"PeriksaLab"> | number | null
    bhp?: FloatNullableFilter<"PeriksaLab"> | number | null
    tarif_perujuk?: FloatNullableFilter<"PeriksaLab"> | number | null
    tarif_tindakan_dokter?: FloatNullableFilter<"PeriksaLab"> | number | null
    tarif_tindakan_petugas?: FloatNullableFilter<"PeriksaLab"> | number | null
    kso?: FloatNullableFilter<"PeriksaLab"> | number | null
    menejemen?: FloatNullableFilter<"PeriksaLab"> | number | null
    biaya?: FloatNullableFilter<"PeriksaLab"> | number | null
    kd_dokter?: StringNullableFilter<"PeriksaLab"> | string | null
    status?: EnumStatusPeriksaLabNullableFilter<"PeriksaLab"> | $Enums.StatusPeriksaLab | null
    kategori?: EnumKategoriPeriksaLabNullableFilter<"PeriksaLab"> | $Enums.KategoriPeriksaLab | null
  }, "no_rawat_kd_jenis_prw_tgl_periksa_jam">

  export type PeriksaLabOrderByWithAggregationInput = {
    no_rawat?: SortOrder
    nip?: SortOrderInput | SortOrder
    kd_jenis_prw?: SortOrder
    tgl_periksa?: SortOrder
    jam?: SortOrder
    dokter_perujuk?: SortOrderInput | SortOrder
    bagian_rs?: SortOrderInput | SortOrder
    bhp?: SortOrderInput | SortOrder
    tarif_perujuk?: SortOrderInput | SortOrder
    tarif_tindakan_dokter?: SortOrderInput | SortOrder
    tarif_tindakan_petugas?: SortOrderInput | SortOrder
    kso?: SortOrderInput | SortOrder
    menejemen?: SortOrderInput | SortOrder
    biaya?: SortOrderInput | SortOrder
    kd_dokter?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    kategori?: SortOrderInput | SortOrder
    _count?: PeriksaLabCountOrderByAggregateInput
    _avg?: PeriksaLabAvgOrderByAggregateInput
    _max?: PeriksaLabMaxOrderByAggregateInput
    _min?: PeriksaLabMinOrderByAggregateInput
    _sum?: PeriksaLabSumOrderByAggregateInput
  }

  export type PeriksaLabScalarWhereWithAggregatesInput = {
    AND?: PeriksaLabScalarWhereWithAggregatesInput | PeriksaLabScalarWhereWithAggregatesInput[]
    OR?: PeriksaLabScalarWhereWithAggregatesInput[]
    NOT?: PeriksaLabScalarWhereWithAggregatesInput | PeriksaLabScalarWhereWithAggregatesInput[]
    no_rawat?: StringWithAggregatesFilter<"PeriksaLab"> | string
    nip?: StringNullableWithAggregatesFilter<"PeriksaLab"> | string | null
    kd_jenis_prw?: StringWithAggregatesFilter<"PeriksaLab"> | string
    tgl_periksa?: DateTimeWithAggregatesFilter<"PeriksaLab"> | Date | string
    jam?: DateTimeWithAggregatesFilter<"PeriksaLab"> | Date | string
    dokter_perujuk?: StringNullableWithAggregatesFilter<"PeriksaLab"> | string | null
    bagian_rs?: FloatNullableWithAggregatesFilter<"PeriksaLab"> | number | null
    bhp?: FloatNullableWithAggregatesFilter<"PeriksaLab"> | number | null
    tarif_perujuk?: FloatNullableWithAggregatesFilter<"PeriksaLab"> | number | null
    tarif_tindakan_dokter?: FloatNullableWithAggregatesFilter<"PeriksaLab"> | number | null
    tarif_tindakan_petugas?: FloatNullableWithAggregatesFilter<"PeriksaLab"> | number | null
    kso?: FloatNullableWithAggregatesFilter<"PeriksaLab"> | number | null
    menejemen?: FloatNullableWithAggregatesFilter<"PeriksaLab"> | number | null
    biaya?: FloatNullableWithAggregatesFilter<"PeriksaLab"> | number | null
    kd_dokter?: StringNullableWithAggregatesFilter<"PeriksaLab"> | string | null
    status?: EnumStatusPeriksaLabNullableWithAggregatesFilter<"PeriksaLab"> | $Enums.StatusPeriksaLab | null
    kategori?: EnumKategoriPeriksaLabNullableWithAggregatesFilter<"PeriksaLab"> | $Enums.KategoriPeriksaLab | null
  }

  export type PetugasWhereInput = {
    AND?: PetugasWhereInput | PetugasWhereInput[]
    OR?: PetugasWhereInput[]
    NOT?: PetugasWhereInput | PetugasWhereInput[]
    nip?: StringFilter<"Petugas"> | string
    nama?: StringFilter<"Petugas"> | string
    jk?: EnumJenisKelaminFilter<"Petugas"> | $Enums.JenisKelamin
    tmpLahir?: StringNullableFilter<"Petugas"> | string | null
    tglLahir?: DateTimeNullableFilter<"Petugas"> | Date | string | null
    golDarah?: EnumGolDarahNullableFilter<"Petugas"> | $Enums.GolDarah | null
    agama?: StringNullableFilter<"Petugas"> | string | null
    sttsNikah?: EnumStatusNikahNullableFilter<"Petugas"> | $Enums.StatusNikah | null
    alamat?: StringNullableFilter<"Petugas"> | string | null
    kdJbtn?: StringNullableFilter<"Petugas"> | string | null
    noTelp?: StringNullableFilter<"Petugas"> | string | null
    email?: StringNullableFilter<"Petugas"> | string | null
    status?: EnumStatusPetugasNullableFilter<"Petugas"> | $Enums.StatusPetugas | null
  }

  export type PetugasOrderByWithRelationInput = {
    nip?: SortOrder
    nama?: SortOrder
    jk?: SortOrder
    tmpLahir?: SortOrderInput | SortOrder
    tglLahir?: SortOrderInput | SortOrder
    golDarah?: SortOrderInput | SortOrder
    agama?: SortOrderInput | SortOrder
    sttsNikah?: SortOrderInput | SortOrder
    alamat?: SortOrderInput | SortOrder
    kdJbtn?: SortOrderInput | SortOrder
    noTelp?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    _relevance?: PetugasOrderByRelevanceInput
  }

  export type PetugasWhereUniqueInput = Prisma.AtLeast<{
    nip?: string
    AND?: PetugasWhereInput | PetugasWhereInput[]
    OR?: PetugasWhereInput[]
    NOT?: PetugasWhereInput | PetugasWhereInput[]
    nama?: StringFilter<"Petugas"> | string
    jk?: EnumJenisKelaminFilter<"Petugas"> | $Enums.JenisKelamin
    tmpLahir?: StringNullableFilter<"Petugas"> | string | null
    tglLahir?: DateTimeNullableFilter<"Petugas"> | Date | string | null
    golDarah?: EnumGolDarahNullableFilter<"Petugas"> | $Enums.GolDarah | null
    agama?: StringNullableFilter<"Petugas"> | string | null
    sttsNikah?: EnumStatusNikahNullableFilter<"Petugas"> | $Enums.StatusNikah | null
    alamat?: StringNullableFilter<"Petugas"> | string | null
    kdJbtn?: StringNullableFilter<"Petugas"> | string | null
    noTelp?: StringNullableFilter<"Petugas"> | string | null
    email?: StringNullableFilter<"Petugas"> | string | null
    status?: EnumStatusPetugasNullableFilter<"Petugas"> | $Enums.StatusPetugas | null
  }, "nip">

  export type PetugasOrderByWithAggregationInput = {
    nip?: SortOrder
    nama?: SortOrder
    jk?: SortOrder
    tmpLahir?: SortOrderInput | SortOrder
    tglLahir?: SortOrderInput | SortOrder
    golDarah?: SortOrderInput | SortOrder
    agama?: SortOrderInput | SortOrder
    sttsNikah?: SortOrderInput | SortOrder
    alamat?: SortOrderInput | SortOrder
    kdJbtn?: SortOrderInput | SortOrder
    noTelp?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    _count?: PetugasCountOrderByAggregateInput
    _max?: PetugasMaxOrderByAggregateInput
    _min?: PetugasMinOrderByAggregateInput
  }

  export type PetugasScalarWhereWithAggregatesInput = {
    AND?: PetugasScalarWhereWithAggregatesInput | PetugasScalarWhereWithAggregatesInput[]
    OR?: PetugasScalarWhereWithAggregatesInput[]
    NOT?: PetugasScalarWhereWithAggregatesInput | PetugasScalarWhereWithAggregatesInput[]
    nip?: StringWithAggregatesFilter<"Petugas"> | string
    nama?: StringWithAggregatesFilter<"Petugas"> | string
    jk?: EnumJenisKelaminWithAggregatesFilter<"Petugas"> | $Enums.JenisKelamin
    tmpLahir?: StringNullableWithAggregatesFilter<"Petugas"> | string | null
    tglLahir?: DateTimeNullableWithAggregatesFilter<"Petugas"> | Date | string | null
    golDarah?: EnumGolDarahNullableWithAggregatesFilter<"Petugas"> | $Enums.GolDarah | null
    agama?: StringNullableWithAggregatesFilter<"Petugas"> | string | null
    sttsNikah?: EnumStatusNikahNullableWithAggregatesFilter<"Petugas"> | $Enums.StatusNikah | null
    alamat?: StringNullableWithAggregatesFilter<"Petugas"> | string | null
    kdJbtn?: StringNullableWithAggregatesFilter<"Petugas"> | string | null
    noTelp?: StringNullableWithAggregatesFilter<"Petugas"> | string | null
    email?: StringNullableWithAggregatesFilter<"Petugas"> | string | null
    status?: EnumStatusPetugasNullableWithAggregatesFilter<"Petugas"> | $Enums.StatusPetugas | null
  }

  export type PoliklinikWhereInput = {
    AND?: PoliklinikWhereInput | PoliklinikWhereInput[]
    OR?: PoliklinikWhereInput[]
    NOT?: PoliklinikWhereInput | PoliklinikWhereInput[]
    kd_poli?: StringFilter<"Poliklinik"> | string
    nm_poli?: StringFilter<"Poliklinik"> | string
    registrasi?: FloatFilter<"Poliklinik"> | number
    registrasilama?: FloatFilter<"Poliklinik"> | number
    status?: EnumPoliklinikStatusFilter<"Poliklinik"> | $Enums.PoliklinikStatus
  }

  export type PoliklinikOrderByWithRelationInput = {
    kd_poli?: SortOrder
    nm_poli?: SortOrder
    registrasi?: SortOrder
    registrasilama?: SortOrder
    status?: SortOrder
    _relevance?: PoliklinikOrderByRelevanceInput
  }

  export type PoliklinikWhereUniqueInput = Prisma.AtLeast<{
    kd_poli?: string
    AND?: PoliklinikWhereInput | PoliklinikWhereInput[]
    OR?: PoliklinikWhereInput[]
    NOT?: PoliklinikWhereInput | PoliklinikWhereInput[]
    nm_poli?: StringFilter<"Poliklinik"> | string
    registrasi?: FloatFilter<"Poliklinik"> | number
    registrasilama?: FloatFilter<"Poliklinik"> | number
    status?: EnumPoliklinikStatusFilter<"Poliklinik"> | $Enums.PoliklinikStatus
  }, "kd_poli">

  export type PoliklinikOrderByWithAggregationInput = {
    kd_poli?: SortOrder
    nm_poli?: SortOrder
    registrasi?: SortOrder
    registrasilama?: SortOrder
    status?: SortOrder
    _count?: PoliklinikCountOrderByAggregateInput
    _avg?: PoliklinikAvgOrderByAggregateInput
    _max?: PoliklinikMaxOrderByAggregateInput
    _min?: PoliklinikMinOrderByAggregateInput
    _sum?: PoliklinikSumOrderByAggregateInput
  }

  export type PoliklinikScalarWhereWithAggregatesInput = {
    AND?: PoliklinikScalarWhereWithAggregatesInput | PoliklinikScalarWhereWithAggregatesInput[]
    OR?: PoliklinikScalarWhereWithAggregatesInput[]
    NOT?: PoliklinikScalarWhereWithAggregatesInput | PoliklinikScalarWhereWithAggregatesInput[]
    kd_poli?: StringWithAggregatesFilter<"Poliklinik"> | string
    nm_poli?: StringWithAggregatesFilter<"Poliklinik"> | string
    registrasi?: FloatWithAggregatesFilter<"Poliklinik"> | number
    registrasilama?: FloatWithAggregatesFilter<"Poliklinik"> | number
    status?: EnumPoliklinikStatusWithAggregatesFilter<"Poliklinik"> | $Enums.PoliklinikStatus
  }

  export type RegPeriksaWhereInput = {
    AND?: RegPeriksaWhereInput | RegPeriksaWhereInput[]
    OR?: RegPeriksaWhereInput[]
    NOT?: RegPeriksaWhereInput | RegPeriksaWhereInput[]
    no_reg?: StringFilter<"RegPeriksa"> | string
    no_rawat?: StringFilter<"RegPeriksa"> | string
    tgl_registrasi?: DateTimeFilter<"RegPeriksa"> | Date | string
    jam_reg?: DateTimeFilter<"RegPeriksa"> | Date | string
    kd_dokter?: StringFilter<"RegPeriksa"> | string
    no_rkm_medis?: StringFilter<"RegPeriksa"> | string
    kd_poli?: StringFilter<"RegPeriksa"> | string
    p_jawab?: StringFilter<"RegPeriksa"> | string
    almt_pj?: StringFilter<"RegPeriksa"> | string
    hubunganpj?: StringFilter<"RegPeriksa"> | string
    biaya_reg?: FloatFilter<"RegPeriksa"> | number
    stts?: EnumStatusRegPeriksaFilter<"RegPeriksa"> | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFilter<"RegPeriksa"> | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFilter<"RegPeriksa"> | $Enums.StatusLanjut
    kd_pj?: StringFilter<"RegPeriksa"> | string
    umurdaftar?: IntFilter<"RegPeriksa"> | number
    sttsumur?: EnumStatusUmurFilter<"RegPeriksa"> | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFilter<"RegPeriksa"> | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFilter<"RegPeriksa"> | $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanListRelationFilter
    detailNotaInap?: DetailNotaInapListRelationFilter
  }

  export type RegPeriksaOrderByWithRelationInput = {
    no_reg?: SortOrder
    no_rawat?: SortOrder
    tgl_registrasi?: SortOrder
    jam_reg?: SortOrder
    kd_dokter?: SortOrder
    no_rkm_medis?: SortOrder
    kd_poli?: SortOrder
    p_jawab?: SortOrder
    almt_pj?: SortOrder
    hubunganpj?: SortOrder
    biaya_reg?: SortOrder
    stts?: SortOrder
    stts_daftar?: SortOrder
    status_lanjut?: SortOrder
    kd_pj?: SortOrder
    umurdaftar?: SortOrder
    sttsumur?: SortOrder
    status_bayar?: SortOrder
    status_poli?: SortOrder
    detailNotaJalan?: DetailNotaJalanOrderByRelationAggregateInput
    detailNotaInap?: DetailNotaInapOrderByRelationAggregateInput
    _relevance?: RegPeriksaOrderByRelevanceInput
  }

  export type RegPeriksaWhereUniqueInput = Prisma.AtLeast<{
    no_rawat?: string
    AND?: RegPeriksaWhereInput | RegPeriksaWhereInput[]
    OR?: RegPeriksaWhereInput[]
    NOT?: RegPeriksaWhereInput | RegPeriksaWhereInput[]
    no_reg?: StringFilter<"RegPeriksa"> | string
    tgl_registrasi?: DateTimeFilter<"RegPeriksa"> | Date | string
    jam_reg?: DateTimeFilter<"RegPeriksa"> | Date | string
    kd_dokter?: StringFilter<"RegPeriksa"> | string
    no_rkm_medis?: StringFilter<"RegPeriksa"> | string
    kd_poli?: StringFilter<"RegPeriksa"> | string
    p_jawab?: StringFilter<"RegPeriksa"> | string
    almt_pj?: StringFilter<"RegPeriksa"> | string
    hubunganpj?: StringFilter<"RegPeriksa"> | string
    biaya_reg?: FloatFilter<"RegPeriksa"> | number
    stts?: EnumStatusRegPeriksaFilter<"RegPeriksa"> | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFilter<"RegPeriksa"> | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFilter<"RegPeriksa"> | $Enums.StatusLanjut
    kd_pj?: StringFilter<"RegPeriksa"> | string
    umurdaftar?: IntFilter<"RegPeriksa"> | number
    sttsumur?: EnumStatusUmurFilter<"RegPeriksa"> | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFilter<"RegPeriksa"> | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFilter<"RegPeriksa"> | $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanListRelationFilter
    detailNotaInap?: DetailNotaInapListRelationFilter
  }, "no_rawat">

  export type RegPeriksaOrderByWithAggregationInput = {
    no_reg?: SortOrder
    no_rawat?: SortOrder
    tgl_registrasi?: SortOrder
    jam_reg?: SortOrder
    kd_dokter?: SortOrder
    no_rkm_medis?: SortOrder
    kd_poli?: SortOrder
    p_jawab?: SortOrder
    almt_pj?: SortOrder
    hubunganpj?: SortOrder
    biaya_reg?: SortOrder
    stts?: SortOrder
    stts_daftar?: SortOrder
    status_lanjut?: SortOrder
    kd_pj?: SortOrder
    umurdaftar?: SortOrder
    sttsumur?: SortOrder
    status_bayar?: SortOrder
    status_poli?: SortOrder
    _count?: RegPeriksaCountOrderByAggregateInput
    _avg?: RegPeriksaAvgOrderByAggregateInput
    _max?: RegPeriksaMaxOrderByAggregateInput
    _min?: RegPeriksaMinOrderByAggregateInput
    _sum?: RegPeriksaSumOrderByAggregateInput
  }

  export type RegPeriksaScalarWhereWithAggregatesInput = {
    AND?: RegPeriksaScalarWhereWithAggregatesInput | RegPeriksaScalarWhereWithAggregatesInput[]
    OR?: RegPeriksaScalarWhereWithAggregatesInput[]
    NOT?: RegPeriksaScalarWhereWithAggregatesInput | RegPeriksaScalarWhereWithAggregatesInput[]
    no_reg?: StringWithAggregatesFilter<"RegPeriksa"> | string
    no_rawat?: StringWithAggregatesFilter<"RegPeriksa"> | string
    tgl_registrasi?: DateTimeWithAggregatesFilter<"RegPeriksa"> | Date | string
    jam_reg?: DateTimeWithAggregatesFilter<"RegPeriksa"> | Date | string
    kd_dokter?: StringWithAggregatesFilter<"RegPeriksa"> | string
    no_rkm_medis?: StringWithAggregatesFilter<"RegPeriksa"> | string
    kd_poli?: StringWithAggregatesFilter<"RegPeriksa"> | string
    p_jawab?: StringWithAggregatesFilter<"RegPeriksa"> | string
    almt_pj?: StringWithAggregatesFilter<"RegPeriksa"> | string
    hubunganpj?: StringWithAggregatesFilter<"RegPeriksa"> | string
    biaya_reg?: FloatWithAggregatesFilter<"RegPeriksa"> | number
    stts?: EnumStatusRegPeriksaWithAggregatesFilter<"RegPeriksa"> | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarWithAggregatesFilter<"RegPeriksa"> | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutWithAggregatesFilter<"RegPeriksa"> | $Enums.StatusLanjut
    kd_pj?: StringWithAggregatesFilter<"RegPeriksa"> | string
    umurdaftar?: IntWithAggregatesFilter<"RegPeriksa"> | number
    sttsumur?: EnumStatusUmurWithAggregatesFilter<"RegPeriksa"> | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarWithAggregatesFilter<"RegPeriksa"> | $Enums.StatusBayar
    status_poli?: EnumStatusPoliWithAggregatesFilter<"RegPeriksa"> | $Enums.StatusPoli
  }

  export type ResepObatWhereInput = {
    AND?: ResepObatWhereInput | ResepObatWhereInput[]
    OR?: ResepObatWhereInput[]
    NOT?: ResepObatWhereInput | ResepObatWhereInput[]
    no_resep?: StringFilter<"ResepObat"> | string
    tgl_perawatan?: DateTimeFilter<"ResepObat"> | Date | string
    jam?: DateTimeFilter<"ResepObat"> | Date | string
    no_rawat?: StringFilter<"ResepObat"> | string
    kd_dokter?: StringFilter<"ResepObat"> | string
    tgl_peresepan?: DateTimeFilter<"ResepObat"> | Date | string
    jam_peresepan?: DateTimeFilter<"ResepObat"> | Date | string
    status?: EnumStatusResepObatFilter<"ResepObat"> | $Enums.StatusResepObat
    tgl_penyerahan?: DateTimeFilter<"ResepObat"> | Date | string
    jam_penyerahan?: DateTimeFilter<"ResepObat"> | Date | string
  }

  export type ResepObatOrderByWithRelationInput = {
    no_resep?: SortOrder
    tgl_perawatan?: SortOrder
    jam?: SortOrder
    no_rawat?: SortOrder
    kd_dokter?: SortOrder
    tgl_peresepan?: SortOrder
    jam_peresepan?: SortOrder
    status?: SortOrder
    tgl_penyerahan?: SortOrder
    jam_penyerahan?: SortOrder
    _relevance?: ResepObatOrderByRelevanceInput
  }

  export type ResepObatWhereUniqueInput = Prisma.AtLeast<{
    no_resep?: string
    AND?: ResepObatWhereInput | ResepObatWhereInput[]
    OR?: ResepObatWhereInput[]
    NOT?: ResepObatWhereInput | ResepObatWhereInput[]
    tgl_perawatan?: DateTimeFilter<"ResepObat"> | Date | string
    jam?: DateTimeFilter<"ResepObat"> | Date | string
    no_rawat?: StringFilter<"ResepObat"> | string
    kd_dokter?: StringFilter<"ResepObat"> | string
    tgl_peresepan?: DateTimeFilter<"ResepObat"> | Date | string
    jam_peresepan?: DateTimeFilter<"ResepObat"> | Date | string
    status?: EnumStatusResepObatFilter<"ResepObat"> | $Enums.StatusResepObat
    tgl_penyerahan?: DateTimeFilter<"ResepObat"> | Date | string
    jam_penyerahan?: DateTimeFilter<"ResepObat"> | Date | string
  }, "no_resep">

  export type ResepObatOrderByWithAggregationInput = {
    no_resep?: SortOrder
    tgl_perawatan?: SortOrder
    jam?: SortOrder
    no_rawat?: SortOrder
    kd_dokter?: SortOrder
    tgl_peresepan?: SortOrder
    jam_peresepan?: SortOrder
    status?: SortOrder
    tgl_penyerahan?: SortOrder
    jam_penyerahan?: SortOrder
    _count?: ResepObatCountOrderByAggregateInput
    _max?: ResepObatMaxOrderByAggregateInput
    _min?: ResepObatMinOrderByAggregateInput
  }

  export type ResepObatScalarWhereWithAggregatesInput = {
    AND?: ResepObatScalarWhereWithAggregatesInput | ResepObatScalarWhereWithAggregatesInput[]
    OR?: ResepObatScalarWhereWithAggregatesInput[]
    NOT?: ResepObatScalarWhereWithAggregatesInput | ResepObatScalarWhereWithAggregatesInput[]
    no_resep?: StringWithAggregatesFilter<"ResepObat"> | string
    tgl_perawatan?: DateTimeWithAggregatesFilter<"ResepObat"> | Date | string
    jam?: DateTimeWithAggregatesFilter<"ResepObat"> | Date | string
    no_rawat?: StringWithAggregatesFilter<"ResepObat"> | string
    kd_dokter?: StringWithAggregatesFilter<"ResepObat"> | string
    tgl_peresepan?: DateTimeWithAggregatesFilter<"ResepObat"> | Date | string
    jam_peresepan?: DateTimeWithAggregatesFilter<"ResepObat"> | Date | string
    status?: EnumStatusResepObatWithAggregatesFilter<"ResepObat"> | $Enums.StatusResepObat
    tgl_penyerahan?: DateTimeWithAggregatesFilter<"ResepObat"> | Date | string
    jam_penyerahan?: DateTimeWithAggregatesFilter<"ResepObat"> | Date | string
  }

  export type RuangOkWhereInput = {
    AND?: RuangOkWhereInput | RuangOkWhereInput[]
    OR?: RuangOkWhereInput[]
    NOT?: RuangOkWhereInput | RuangOkWhereInput[]
    kd_ruang_ok?: StringFilter<"RuangOk"> | string
    nm_ruang_ok?: StringFilter<"RuangOk"> | string
  }

  export type RuangOkOrderByWithRelationInput = {
    kd_ruang_ok?: SortOrder
    nm_ruang_ok?: SortOrder
    _relevance?: RuangOkOrderByRelevanceInput
  }

  export type RuangOkWhereUniqueInput = Prisma.AtLeast<{
    kd_ruang_ok?: string
    AND?: RuangOkWhereInput | RuangOkWhereInput[]
    OR?: RuangOkWhereInput[]
    NOT?: RuangOkWhereInput | RuangOkWhereInput[]
    nm_ruang_ok?: StringFilter<"RuangOk"> | string
  }, "kd_ruang_ok">

  export type RuangOkOrderByWithAggregationInput = {
    kd_ruang_ok?: SortOrder
    nm_ruang_ok?: SortOrder
    _count?: RuangOkCountOrderByAggregateInput
    _max?: RuangOkMaxOrderByAggregateInput
    _min?: RuangOkMinOrderByAggregateInput
  }

  export type RuangOkScalarWhereWithAggregatesInput = {
    AND?: RuangOkScalarWhereWithAggregatesInput | RuangOkScalarWhereWithAggregatesInput[]
    OR?: RuangOkScalarWhereWithAggregatesInput[]
    NOT?: RuangOkScalarWhereWithAggregatesInput | RuangOkScalarWhereWithAggregatesInput[]
    kd_ruang_ok?: StringWithAggregatesFilter<"RuangOk"> | string
    nm_ruang_ok?: StringWithAggregatesFilter<"RuangOk"> | string
  }

  export type TelaahFarmasiWhereInput = {
    AND?: TelaahFarmasiWhereInput | TelaahFarmasiWhereInput[]
    OR?: TelaahFarmasiWhereInput[]
    NOT?: TelaahFarmasiWhereInput | TelaahFarmasiWhereInput[]
    no_resep?: StringFilter<"TelaahFarmasi"> | string
    resep_identifikasi_pasien?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_tepat_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_tepat_dosis?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_tepat_cara_pemberian?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_tepat_waktu_pemberian?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_ada_tidak_duplikasi_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_interaksi_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_kontra_indikasi_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: StringNullableFilter<"TelaahFarmasi"> | string | null
    obat_tepat_pasien?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_dosis?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    nip?: StringNullableFilter<"TelaahFarmasi"> | string | null
  }

  export type TelaahFarmasiOrderByWithRelationInput = {
    no_resep?: SortOrder
    resep_identifikasi_pasien?: SortOrderInput | SortOrder
    resep_ket_identifikasi_pasien?: SortOrderInput | SortOrder
    resep_tepat_obat?: SortOrderInput | SortOrder
    resep_ket_tepat_obat?: SortOrderInput | SortOrder
    resep_tepat_dosis?: SortOrderInput | SortOrder
    resep_ket_tepat_dosis?: SortOrderInput | SortOrder
    resep_tepat_cara_pemberian?: SortOrderInput | SortOrder
    resep_ket_tepat_cara_pemberian?: SortOrderInput | SortOrder
    resep_tepat_waktu_pemberian?: SortOrderInput | SortOrder
    resep_ket_tepat_waktu_pemberian?: SortOrderInput | SortOrder
    resep_ada_tidak_duplikasi_obat?: SortOrderInput | SortOrder
    resep_ket_ada_tidak_duplikasi_obat?: SortOrderInput | SortOrder
    resep_interaksi_obat?: SortOrderInput | SortOrder
    resep_ket_interaksi_obat?: SortOrderInput | SortOrder
    resep_kontra_indikasi_obat?: SortOrderInput | SortOrder
    resep_ket_kontra_indikasi_obat?: SortOrderInput | SortOrder
    obat_tepat_pasien?: SortOrderInput | SortOrder
    obat_tepat_obat?: SortOrderInput | SortOrder
    obat_tepat_dosis?: SortOrderInput | SortOrder
    obat_tepat_cara_pemberian?: SortOrderInput | SortOrder
    obat_tepat_waktu_pemberian?: SortOrderInput | SortOrder
    nip?: SortOrderInput | SortOrder
    _relevance?: TelaahFarmasiOrderByRelevanceInput
  }

  export type TelaahFarmasiWhereUniqueInput = Prisma.AtLeast<{
    no_resep?: string
    AND?: TelaahFarmasiWhereInput | TelaahFarmasiWhereInput[]
    OR?: TelaahFarmasiWhereInput[]
    NOT?: TelaahFarmasiWhereInput | TelaahFarmasiWhereInput[]
    resep_identifikasi_pasien?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_tepat_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_tepat_dosis?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_tepat_cara_pemberian?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_tepat_waktu_pemberian?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_ada_tidak_duplikasi_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_interaksi_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: StringNullableFilter<"TelaahFarmasi"> | string | null
    resep_kontra_indikasi_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: StringNullableFilter<"TelaahFarmasi"> | string | null
    obat_tepat_pasien?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_obat?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_dosis?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: EnumTelaahStatusNullableFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    nip?: StringNullableFilter<"TelaahFarmasi"> | string | null
  }, "no_resep">

  export type TelaahFarmasiOrderByWithAggregationInput = {
    no_resep?: SortOrder
    resep_identifikasi_pasien?: SortOrderInput | SortOrder
    resep_ket_identifikasi_pasien?: SortOrderInput | SortOrder
    resep_tepat_obat?: SortOrderInput | SortOrder
    resep_ket_tepat_obat?: SortOrderInput | SortOrder
    resep_tepat_dosis?: SortOrderInput | SortOrder
    resep_ket_tepat_dosis?: SortOrderInput | SortOrder
    resep_tepat_cara_pemberian?: SortOrderInput | SortOrder
    resep_ket_tepat_cara_pemberian?: SortOrderInput | SortOrder
    resep_tepat_waktu_pemberian?: SortOrderInput | SortOrder
    resep_ket_tepat_waktu_pemberian?: SortOrderInput | SortOrder
    resep_ada_tidak_duplikasi_obat?: SortOrderInput | SortOrder
    resep_ket_ada_tidak_duplikasi_obat?: SortOrderInput | SortOrder
    resep_interaksi_obat?: SortOrderInput | SortOrder
    resep_ket_interaksi_obat?: SortOrderInput | SortOrder
    resep_kontra_indikasi_obat?: SortOrderInput | SortOrder
    resep_ket_kontra_indikasi_obat?: SortOrderInput | SortOrder
    obat_tepat_pasien?: SortOrderInput | SortOrder
    obat_tepat_obat?: SortOrderInput | SortOrder
    obat_tepat_dosis?: SortOrderInput | SortOrder
    obat_tepat_cara_pemberian?: SortOrderInput | SortOrder
    obat_tepat_waktu_pemberian?: SortOrderInput | SortOrder
    nip?: SortOrderInput | SortOrder
    _count?: TelaahFarmasiCountOrderByAggregateInput
    _max?: TelaahFarmasiMaxOrderByAggregateInput
    _min?: TelaahFarmasiMinOrderByAggregateInput
  }

  export type TelaahFarmasiScalarWhereWithAggregatesInput = {
    AND?: TelaahFarmasiScalarWhereWithAggregatesInput | TelaahFarmasiScalarWhereWithAggregatesInput[]
    OR?: TelaahFarmasiScalarWhereWithAggregatesInput[]
    NOT?: TelaahFarmasiScalarWhereWithAggregatesInput | TelaahFarmasiScalarWhereWithAggregatesInput[]
    no_resep?: StringWithAggregatesFilter<"TelaahFarmasi"> | string
    resep_identifikasi_pasien?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
    resep_tepat_obat?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
    resep_tepat_dosis?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
    resep_tepat_cara_pemberian?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
    resep_tepat_waktu_pemberian?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
    resep_ada_tidak_duplikasi_obat?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
    resep_interaksi_obat?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
    resep_kontra_indikasi_obat?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
    obat_tepat_pasien?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_obat?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_dosis?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: EnumTelaahStatusNullableWithAggregatesFilter<"TelaahFarmasi"> | $Enums.TelaahStatus | null
    nip?: StringNullableWithAggregatesFilter<"TelaahFarmasi"> | string | null
  }

  export type booking_operasiCreateInput = {
    no_rawat: string
    kode_paket: string
    tanggal: Date | string
    jam_mulai: Date | string
    jam_selesai: Date | string
    status: $Enums.StatusBookingOperasi
    kd_dokter: string
    kd_ruang_ok: string
  }

  export type booking_operasiUncheckedCreateInput = {
    no_rawat: string
    kode_paket: string
    tanggal: Date | string
    jam_mulai: Date | string
    jam_selesai: Date | string
    status: $Enums.StatusBookingOperasi
    kd_dokter: string
    kd_ruang_ok: string
  }

  export type booking_operasiUpdateInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    kode_paket?: StringFieldUpdateOperationsInput | string
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_mulai?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_selesai?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusBookingOperasiFieldUpdateOperationsInput | $Enums.StatusBookingOperasi
    kd_dokter?: StringFieldUpdateOperationsInput | string
    kd_ruang_ok?: StringFieldUpdateOperationsInput | string
  }

  export type booking_operasiUncheckedUpdateInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    kode_paket?: StringFieldUpdateOperationsInput | string
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_mulai?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_selesai?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusBookingOperasiFieldUpdateOperationsInput | $Enums.StatusBookingOperasi
    kd_dokter?: StringFieldUpdateOperationsInput | string
    kd_ruang_ok?: StringFieldUpdateOperationsInput | string
  }

  export type booking_operasiCreateManyInput = {
    no_rawat: string
    kode_paket: string
    tanggal: Date | string
    jam_mulai: Date | string
    jam_selesai: Date | string
    status: $Enums.StatusBookingOperasi
    kd_dokter: string
    kd_ruang_ok: string
  }

  export type booking_operasiUpdateManyMutationInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    kode_paket?: StringFieldUpdateOperationsInput | string
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_mulai?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_selesai?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusBookingOperasiFieldUpdateOperationsInput | $Enums.StatusBookingOperasi
    kd_dokter?: StringFieldUpdateOperationsInput | string
    kd_ruang_ok?: StringFieldUpdateOperationsInput | string
  }

  export type booking_operasiUncheckedUpdateManyInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    kode_paket?: StringFieldUpdateOperationsInput | string
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_mulai?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_selesai?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusBookingOperasiFieldUpdateOperationsInput | $Enums.StatusBookingOperasi
    kd_dokter?: StringFieldUpdateOperationsInput | string
    kd_ruang_ok?: StringFieldUpdateOperationsInput | string
  }

  export type databarangCreateInput = {
    kode_brng: string
    nama_brng: string
    kode_satbesar: string
    kode_sat: string
    letak_barang: string
    dasar: number
    h_beli: number
    ralan: number
    kelas1: number
    kelas2: number
    kelas3: number
    utama: number
    vip: number
    vvip: number
    beliluar: number
    jualbebas: number
    karyawan: number
    stokminimal: number
    kdjns: string
    isi: number
    kapasitas: number
    expire: Date | string
    status?: $Enums.StatusBarang
    kode_industri: string
    kode_kategori: string
    kode_golongan: string
  }

  export type databarangUncheckedCreateInput = {
    kode_brng: string
    nama_brng: string
    kode_satbesar: string
    kode_sat: string
    letak_barang: string
    dasar: number
    h_beli: number
    ralan: number
    kelas1: number
    kelas2: number
    kelas3: number
    utama: number
    vip: number
    vvip: number
    beliluar: number
    jualbebas: number
    karyawan: number
    stokminimal: number
    kdjns: string
    isi: number
    kapasitas: number
    expire: Date | string
    status?: $Enums.StatusBarang
    kode_industri: string
    kode_kategori: string
    kode_golongan: string
  }

  export type databarangUpdateInput = {
    kode_brng?: StringFieldUpdateOperationsInput | string
    nama_brng?: StringFieldUpdateOperationsInput | string
    kode_satbesar?: StringFieldUpdateOperationsInput | string
    kode_sat?: StringFieldUpdateOperationsInput | string
    letak_barang?: StringFieldUpdateOperationsInput | string
    dasar?: FloatFieldUpdateOperationsInput | number
    h_beli?: FloatFieldUpdateOperationsInput | number
    ralan?: FloatFieldUpdateOperationsInput | number
    kelas1?: FloatFieldUpdateOperationsInput | number
    kelas2?: FloatFieldUpdateOperationsInput | number
    kelas3?: FloatFieldUpdateOperationsInput | number
    utama?: FloatFieldUpdateOperationsInput | number
    vip?: FloatFieldUpdateOperationsInput | number
    vvip?: FloatFieldUpdateOperationsInput | number
    beliluar?: FloatFieldUpdateOperationsInput | number
    jualbebas?: FloatFieldUpdateOperationsInput | number
    karyawan?: FloatFieldUpdateOperationsInput | number
    stokminimal?: FloatFieldUpdateOperationsInput | number
    kdjns?: StringFieldUpdateOperationsInput | string
    isi?: FloatFieldUpdateOperationsInput | number
    kapasitas?: FloatFieldUpdateOperationsInput | number
    expire?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusBarangFieldUpdateOperationsInput | $Enums.StatusBarang
    kode_industri?: StringFieldUpdateOperationsInput | string
    kode_kategori?: StringFieldUpdateOperationsInput | string
    kode_golongan?: StringFieldUpdateOperationsInput | string
  }

  export type databarangUncheckedUpdateInput = {
    kode_brng?: StringFieldUpdateOperationsInput | string
    nama_brng?: StringFieldUpdateOperationsInput | string
    kode_satbesar?: StringFieldUpdateOperationsInput | string
    kode_sat?: StringFieldUpdateOperationsInput | string
    letak_barang?: StringFieldUpdateOperationsInput | string
    dasar?: FloatFieldUpdateOperationsInput | number
    h_beli?: FloatFieldUpdateOperationsInput | number
    ralan?: FloatFieldUpdateOperationsInput | number
    kelas1?: FloatFieldUpdateOperationsInput | number
    kelas2?: FloatFieldUpdateOperationsInput | number
    kelas3?: FloatFieldUpdateOperationsInput | number
    utama?: FloatFieldUpdateOperationsInput | number
    vip?: FloatFieldUpdateOperationsInput | number
    vvip?: FloatFieldUpdateOperationsInput | number
    beliluar?: FloatFieldUpdateOperationsInput | number
    jualbebas?: FloatFieldUpdateOperationsInput | number
    karyawan?: FloatFieldUpdateOperationsInput | number
    stokminimal?: FloatFieldUpdateOperationsInput | number
    kdjns?: StringFieldUpdateOperationsInput | string
    isi?: FloatFieldUpdateOperationsInput | number
    kapasitas?: FloatFieldUpdateOperationsInput | number
    expire?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusBarangFieldUpdateOperationsInput | $Enums.StatusBarang
    kode_industri?: StringFieldUpdateOperationsInput | string
    kode_kategori?: StringFieldUpdateOperationsInput | string
    kode_golongan?: StringFieldUpdateOperationsInput | string
  }

  export type databarangCreateManyInput = {
    kode_brng: string
    nama_brng: string
    kode_satbesar: string
    kode_sat: string
    letak_barang: string
    dasar: number
    h_beli: number
    ralan: number
    kelas1: number
    kelas2: number
    kelas3: number
    utama: number
    vip: number
    vvip: number
    beliluar: number
    jualbebas: number
    karyawan: number
    stokminimal: number
    kdjns: string
    isi: number
    kapasitas: number
    expire: Date | string
    status?: $Enums.StatusBarang
    kode_industri: string
    kode_kategori: string
    kode_golongan: string
  }

  export type databarangUpdateManyMutationInput = {
    kode_brng?: StringFieldUpdateOperationsInput | string
    nama_brng?: StringFieldUpdateOperationsInput | string
    kode_satbesar?: StringFieldUpdateOperationsInput | string
    kode_sat?: StringFieldUpdateOperationsInput | string
    letak_barang?: StringFieldUpdateOperationsInput | string
    dasar?: FloatFieldUpdateOperationsInput | number
    h_beli?: FloatFieldUpdateOperationsInput | number
    ralan?: FloatFieldUpdateOperationsInput | number
    kelas1?: FloatFieldUpdateOperationsInput | number
    kelas2?: FloatFieldUpdateOperationsInput | number
    kelas3?: FloatFieldUpdateOperationsInput | number
    utama?: FloatFieldUpdateOperationsInput | number
    vip?: FloatFieldUpdateOperationsInput | number
    vvip?: FloatFieldUpdateOperationsInput | number
    beliluar?: FloatFieldUpdateOperationsInput | number
    jualbebas?: FloatFieldUpdateOperationsInput | number
    karyawan?: FloatFieldUpdateOperationsInput | number
    stokminimal?: FloatFieldUpdateOperationsInput | number
    kdjns?: StringFieldUpdateOperationsInput | string
    isi?: FloatFieldUpdateOperationsInput | number
    kapasitas?: FloatFieldUpdateOperationsInput | number
    expire?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusBarangFieldUpdateOperationsInput | $Enums.StatusBarang
    kode_industri?: StringFieldUpdateOperationsInput | string
    kode_kategori?: StringFieldUpdateOperationsInput | string
    kode_golongan?: StringFieldUpdateOperationsInput | string
  }

  export type databarangUncheckedUpdateManyInput = {
    kode_brng?: StringFieldUpdateOperationsInput | string
    nama_brng?: StringFieldUpdateOperationsInput | string
    kode_satbesar?: StringFieldUpdateOperationsInput | string
    kode_sat?: StringFieldUpdateOperationsInput | string
    letak_barang?: StringFieldUpdateOperationsInput | string
    dasar?: FloatFieldUpdateOperationsInput | number
    h_beli?: FloatFieldUpdateOperationsInput | number
    ralan?: FloatFieldUpdateOperationsInput | number
    kelas1?: FloatFieldUpdateOperationsInput | number
    kelas2?: FloatFieldUpdateOperationsInput | number
    kelas3?: FloatFieldUpdateOperationsInput | number
    utama?: FloatFieldUpdateOperationsInput | number
    vip?: FloatFieldUpdateOperationsInput | number
    vvip?: FloatFieldUpdateOperationsInput | number
    beliluar?: FloatFieldUpdateOperationsInput | number
    jualbebas?: FloatFieldUpdateOperationsInput | number
    karyawan?: FloatFieldUpdateOperationsInput | number
    stokminimal?: FloatFieldUpdateOperationsInput | number
    kdjns?: StringFieldUpdateOperationsInput | string
    isi?: FloatFieldUpdateOperationsInput | number
    kapasitas?: FloatFieldUpdateOperationsInput | number
    expire?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusBarangFieldUpdateOperationsInput | $Enums.StatusBarang
    kode_industri?: StringFieldUpdateOperationsInput | string
    kode_kategori?: StringFieldUpdateOperationsInput | string
    kode_golongan?: StringFieldUpdateOperationsInput | string
  }

  export type DataTriaseIgdCreateInput = {
    no_rawat: string
    tgl_kunjungan: Date | string
    cara_masuk: $Enums.CaraMasuk
    alat_transportasi: $Enums.AlatTransportasi
    alasan_kedatangan: $Enums.AlasanKedatangan
    keterangan_kedatangan: string
    kode_kasus: string
    tekanan_darah: string
    nadi: string
    pernapasan: string
    suhu: string
    saturasi_o2: string
    nyeri: string
  }

  export type DataTriaseIgdUncheckedCreateInput = {
    no_rawat: string
    tgl_kunjungan: Date | string
    cara_masuk: $Enums.CaraMasuk
    alat_transportasi: $Enums.AlatTransportasi
    alasan_kedatangan: $Enums.AlasanKedatangan
    keterangan_kedatangan: string
    kode_kasus: string
    tekanan_darah: string
    nadi: string
    pernapasan: string
    suhu: string
    saturasi_o2: string
    nyeri: string
  }

  export type DataTriaseIgdUpdateInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_kunjungan?: DateTimeFieldUpdateOperationsInput | Date | string
    cara_masuk?: EnumCaraMasukFieldUpdateOperationsInput | $Enums.CaraMasuk
    alat_transportasi?: EnumAlatTransportasiFieldUpdateOperationsInput | $Enums.AlatTransportasi
    alasan_kedatangan?: EnumAlasanKedatanganFieldUpdateOperationsInput | $Enums.AlasanKedatangan
    keterangan_kedatangan?: StringFieldUpdateOperationsInput | string
    kode_kasus?: StringFieldUpdateOperationsInput | string
    tekanan_darah?: StringFieldUpdateOperationsInput | string
    nadi?: StringFieldUpdateOperationsInput | string
    pernapasan?: StringFieldUpdateOperationsInput | string
    suhu?: StringFieldUpdateOperationsInput | string
    saturasi_o2?: StringFieldUpdateOperationsInput | string
    nyeri?: StringFieldUpdateOperationsInput | string
  }

  export type DataTriaseIgdUncheckedUpdateInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_kunjungan?: DateTimeFieldUpdateOperationsInput | Date | string
    cara_masuk?: EnumCaraMasukFieldUpdateOperationsInput | $Enums.CaraMasuk
    alat_transportasi?: EnumAlatTransportasiFieldUpdateOperationsInput | $Enums.AlatTransportasi
    alasan_kedatangan?: EnumAlasanKedatanganFieldUpdateOperationsInput | $Enums.AlasanKedatangan
    keterangan_kedatangan?: StringFieldUpdateOperationsInput | string
    kode_kasus?: StringFieldUpdateOperationsInput | string
    tekanan_darah?: StringFieldUpdateOperationsInput | string
    nadi?: StringFieldUpdateOperationsInput | string
    pernapasan?: StringFieldUpdateOperationsInput | string
    suhu?: StringFieldUpdateOperationsInput | string
    saturasi_o2?: StringFieldUpdateOperationsInput | string
    nyeri?: StringFieldUpdateOperationsInput | string
  }

  export type DataTriaseIgdCreateManyInput = {
    no_rawat: string
    tgl_kunjungan: Date | string
    cara_masuk: $Enums.CaraMasuk
    alat_transportasi: $Enums.AlatTransportasi
    alasan_kedatangan: $Enums.AlasanKedatangan
    keterangan_kedatangan: string
    kode_kasus: string
    tekanan_darah: string
    nadi: string
    pernapasan: string
    suhu: string
    saturasi_o2: string
    nyeri: string
  }

  export type DataTriaseIgdUpdateManyMutationInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_kunjungan?: DateTimeFieldUpdateOperationsInput | Date | string
    cara_masuk?: EnumCaraMasukFieldUpdateOperationsInput | $Enums.CaraMasuk
    alat_transportasi?: EnumAlatTransportasiFieldUpdateOperationsInput | $Enums.AlatTransportasi
    alasan_kedatangan?: EnumAlasanKedatanganFieldUpdateOperationsInput | $Enums.AlasanKedatangan
    keterangan_kedatangan?: StringFieldUpdateOperationsInput | string
    kode_kasus?: StringFieldUpdateOperationsInput | string
    tekanan_darah?: StringFieldUpdateOperationsInput | string
    nadi?: StringFieldUpdateOperationsInput | string
    pernapasan?: StringFieldUpdateOperationsInput | string
    suhu?: StringFieldUpdateOperationsInput | string
    saturasi_o2?: StringFieldUpdateOperationsInput | string
    nyeri?: StringFieldUpdateOperationsInput | string
  }

  export type DataTriaseIgdUncheckedUpdateManyInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_kunjungan?: DateTimeFieldUpdateOperationsInput | Date | string
    cara_masuk?: EnumCaraMasukFieldUpdateOperationsInput | $Enums.CaraMasuk
    alat_transportasi?: EnumAlatTransportasiFieldUpdateOperationsInput | $Enums.AlatTransportasi
    alasan_kedatangan?: EnumAlasanKedatanganFieldUpdateOperationsInput | $Enums.AlasanKedatangan
    keterangan_kedatangan?: StringFieldUpdateOperationsInput | string
    kode_kasus?: StringFieldUpdateOperationsInput | string
    tekanan_darah?: StringFieldUpdateOperationsInput | string
    nadi?: StringFieldUpdateOperationsInput | string
    pernapasan?: StringFieldUpdateOperationsInput | string
    suhu?: StringFieldUpdateOperationsInput | string
    saturasi_o2?: StringFieldUpdateOperationsInput | string
    nyeri?: StringFieldUpdateOperationsInput | string
  }

  export type DetailNotaInapCreateInput = {
    namaBayar: string
    besarPpn: number
    besarBayar: number
    regPeriksa: RegPeriksaCreateNestedOneWithoutDetailNotaInapInput
  }

  export type DetailNotaInapUncheckedCreateInput = {
    noRawat: string
    namaBayar: string
    besarPpn: number
    besarBayar: number
  }

  export type DetailNotaInapUpdateInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarPpn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
    regPeriksa?: RegPeriksaUpdateOneRequiredWithoutDetailNotaInapNestedInput
  }

  export type DetailNotaInapUncheckedUpdateInput = {
    noRawat?: StringFieldUpdateOperationsInput | string
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarPpn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaInapCreateManyInput = {
    noRawat: string
    namaBayar: string
    besarPpn: number
    besarBayar: number
  }

  export type DetailNotaInapUpdateManyMutationInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarPpn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaInapUncheckedUpdateManyInput = {
    noRawat?: StringFieldUpdateOperationsInput | string
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarPpn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaJalanCreateInput = {
    namaBayar: string
    besarppn: number
    besarBayar: number
    regPeriksa: RegPeriksaCreateNestedOneWithoutDetailNotaJalanInput
  }

  export type DetailNotaJalanUncheckedCreateInput = {
    noRawat: string
    namaBayar: string
    besarppn: number
    besarBayar: number
  }

  export type DetailNotaJalanUpdateInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarppn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
    regPeriksa?: RegPeriksaUpdateOneRequiredWithoutDetailNotaJalanNestedInput
  }

  export type DetailNotaJalanUncheckedUpdateInput = {
    noRawat?: StringFieldUpdateOperationsInput | string
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarppn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaJalanCreateManyInput = {
    noRawat: string
    namaBayar: string
    besarppn: number
    besarBayar: number
  }

  export type DetailNotaJalanUpdateManyMutationInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarppn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaJalanUncheckedUpdateManyInput = {
    noRawat?: StringFieldUpdateOperationsInput | string
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarppn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type dokterCreateInput = {
    kd_dokter: string
    nm_dokter: string
    jk: $Enums.JenisKelamin
    tmp_lahir: string
    tgl_lahir: Date | string
    gol_drh: $Enums.GolonganDarah
    agama: string
    almt_tgl: string
    no_telp: string
    email: string
    stts_nikah: $Enums.StatusNikah
    kd_sps: string
    alumni: string
    no_ijn_praktek: string
    status: $Enums.StatusDokter
  }

  export type dokterUncheckedCreateInput = {
    kd_dokter: string
    nm_dokter: string
    jk: $Enums.JenisKelamin
    tmp_lahir: string
    tgl_lahir: Date | string
    gol_drh: $Enums.GolonganDarah
    agama: string
    almt_tgl: string
    no_telp: string
    email: string
    stts_nikah: $Enums.StatusNikah
    kd_sps: string
    alumni: string
    no_ijn_praktek: string
    status: $Enums.StatusDokter
  }

  export type dokterUpdateInput = {
    kd_dokter?: StringFieldUpdateOperationsInput | string
    nm_dokter?: StringFieldUpdateOperationsInput | string
    jk?: EnumJenisKelaminFieldUpdateOperationsInput | $Enums.JenisKelamin
    tmp_lahir?: StringFieldUpdateOperationsInput | string
    tgl_lahir?: DateTimeFieldUpdateOperationsInput | Date | string
    gol_drh?: EnumGolonganDarahFieldUpdateOperationsInput | $Enums.GolonganDarah
    agama?: StringFieldUpdateOperationsInput | string
    almt_tgl?: StringFieldUpdateOperationsInput | string
    no_telp?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    stts_nikah?: EnumStatusNikahFieldUpdateOperationsInput | $Enums.StatusNikah
    kd_sps?: StringFieldUpdateOperationsInput | string
    alumni?: StringFieldUpdateOperationsInput | string
    no_ijn_praktek?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusDokterFieldUpdateOperationsInput | $Enums.StatusDokter
  }

  export type dokterUncheckedUpdateInput = {
    kd_dokter?: StringFieldUpdateOperationsInput | string
    nm_dokter?: StringFieldUpdateOperationsInput | string
    jk?: EnumJenisKelaminFieldUpdateOperationsInput | $Enums.JenisKelamin
    tmp_lahir?: StringFieldUpdateOperationsInput | string
    tgl_lahir?: DateTimeFieldUpdateOperationsInput | Date | string
    gol_drh?: EnumGolonganDarahFieldUpdateOperationsInput | $Enums.GolonganDarah
    agama?: StringFieldUpdateOperationsInput | string
    almt_tgl?: StringFieldUpdateOperationsInput | string
    no_telp?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    stts_nikah?: EnumStatusNikahFieldUpdateOperationsInput | $Enums.StatusNikah
    kd_sps?: StringFieldUpdateOperationsInput | string
    alumni?: StringFieldUpdateOperationsInput | string
    no_ijn_praktek?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusDokterFieldUpdateOperationsInput | $Enums.StatusDokter
  }

  export type dokterCreateManyInput = {
    kd_dokter: string
    nm_dokter: string
    jk: $Enums.JenisKelamin
    tmp_lahir: string
    tgl_lahir: Date | string
    gol_drh: $Enums.GolonganDarah
    agama: string
    almt_tgl: string
    no_telp: string
    email: string
    stts_nikah: $Enums.StatusNikah
    kd_sps: string
    alumni: string
    no_ijn_praktek: string
    status: $Enums.StatusDokter
  }

  export type dokterUpdateManyMutationInput = {
    kd_dokter?: StringFieldUpdateOperationsInput | string
    nm_dokter?: StringFieldUpdateOperationsInput | string
    jk?: EnumJenisKelaminFieldUpdateOperationsInput | $Enums.JenisKelamin
    tmp_lahir?: StringFieldUpdateOperationsInput | string
    tgl_lahir?: DateTimeFieldUpdateOperationsInput | Date | string
    gol_drh?: EnumGolonganDarahFieldUpdateOperationsInput | $Enums.GolonganDarah
    agama?: StringFieldUpdateOperationsInput | string
    almt_tgl?: StringFieldUpdateOperationsInput | string
    no_telp?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    stts_nikah?: EnumStatusNikahFieldUpdateOperationsInput | $Enums.StatusNikah
    kd_sps?: StringFieldUpdateOperationsInput | string
    alumni?: StringFieldUpdateOperationsInput | string
    no_ijn_praktek?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusDokterFieldUpdateOperationsInput | $Enums.StatusDokter
  }

  export type dokterUncheckedUpdateManyInput = {
    kd_dokter?: StringFieldUpdateOperationsInput | string
    nm_dokter?: StringFieldUpdateOperationsInput | string
    jk?: EnumJenisKelaminFieldUpdateOperationsInput | $Enums.JenisKelamin
    tmp_lahir?: StringFieldUpdateOperationsInput | string
    tgl_lahir?: DateTimeFieldUpdateOperationsInput | Date | string
    gol_drh?: EnumGolonganDarahFieldUpdateOperationsInput | $Enums.GolonganDarah
    agama?: StringFieldUpdateOperationsInput | string
    almt_tgl?: StringFieldUpdateOperationsInput | string
    no_telp?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    stts_nikah?: EnumStatusNikahFieldUpdateOperationsInput | $Enums.StatusNikah
    kd_sps?: StringFieldUpdateOperationsInput | string
    alumni?: StringFieldUpdateOperationsInput | string
    no_ijn_praktek?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusDokterFieldUpdateOperationsInput | $Enums.StatusDokter
  }

  export type KamarCreateInput = {
    kdKamar: string
    kdBangsal: string
    tarifKamar: number
    status: $Enums.StatusKamar
    kelas: $Enums.KelasKamar
    statusData: $Enums.StatusData
  }

  export type KamarUncheckedCreateInput = {
    kdKamar: string
    kdBangsal: string
    tarifKamar: number
    status: $Enums.StatusKamar
    kelas: $Enums.KelasKamar
    statusData: $Enums.StatusData
  }

  export type KamarUpdateInput = {
    kdKamar?: StringFieldUpdateOperationsInput | string
    kdBangsal?: StringFieldUpdateOperationsInput | string
    tarifKamar?: FloatFieldUpdateOperationsInput | number
    status?: EnumStatusKamarFieldUpdateOperationsInput | $Enums.StatusKamar
    kelas?: EnumKelasKamarFieldUpdateOperationsInput | $Enums.KelasKamar
    statusData?: EnumStatusDataFieldUpdateOperationsInput | $Enums.StatusData
  }

  export type KamarUncheckedUpdateInput = {
    kdKamar?: StringFieldUpdateOperationsInput | string
    kdBangsal?: StringFieldUpdateOperationsInput | string
    tarifKamar?: FloatFieldUpdateOperationsInput | number
    status?: EnumStatusKamarFieldUpdateOperationsInput | $Enums.StatusKamar
    kelas?: EnumKelasKamarFieldUpdateOperationsInput | $Enums.KelasKamar
    statusData?: EnumStatusDataFieldUpdateOperationsInput | $Enums.StatusData
  }

  export type KamarCreateManyInput = {
    kdKamar: string
    kdBangsal: string
    tarifKamar: number
    status: $Enums.StatusKamar
    kelas: $Enums.KelasKamar
    statusData: $Enums.StatusData
  }

  export type KamarUpdateManyMutationInput = {
    kdKamar?: StringFieldUpdateOperationsInput | string
    kdBangsal?: StringFieldUpdateOperationsInput | string
    tarifKamar?: FloatFieldUpdateOperationsInput | number
    status?: EnumStatusKamarFieldUpdateOperationsInput | $Enums.StatusKamar
    kelas?: EnumKelasKamarFieldUpdateOperationsInput | $Enums.KelasKamar
    statusData?: EnumStatusDataFieldUpdateOperationsInput | $Enums.StatusData
  }

  export type KamarUncheckedUpdateManyInput = {
    kdKamar?: StringFieldUpdateOperationsInput | string
    kdBangsal?: StringFieldUpdateOperationsInput | string
    tarifKamar?: FloatFieldUpdateOperationsInput | number
    status?: EnumStatusKamarFieldUpdateOperationsInput | $Enums.StatusKamar
    kelas?: EnumKelasKamarFieldUpdateOperationsInput | $Enums.KelasKamar
    statusData?: EnumStatusDataFieldUpdateOperationsInput | $Enums.StatusData
  }

  export type OperasiCreateInput = {
    no_rawat: string
    tgl_operasi: Date | string
    jenis_anasthesi?: string | null
    kategori?: string | null
    operator1: string
    operator2?: string | null
    operator3?: string | null
    asisten_operator1?: string | null
    asisten_operator2?: string | null
    asisten_operator3?: string | null
    instrumen?: string | null
    dokter_anak?: string | null
    perawaat_resusitas?: string | null
    dokter_anestesi?: string | null
    asisten_anestesi?: string | null
    asisten_anestesi2?: string | null
    bidan?: string | null
    bidan2?: string | null
    bidan3?: string | null
    perawat_luar?: string | null
    omloop?: string | null
    omloop2?: string | null
    omloop3?: string | null
    omloop4?: string | null
    omloop5?: string | null
    dokter_pjanak?: string | null
    dokter_umum?: string | null
    kode_paket: string
    biayaoperator1?: number | null
    biayaoperator2?: number | null
    biayaoperator3?: number | null
    biayaasisten_operator1?: number | null
    biayaasisten_operator2?: number | null
    biayaasisten_operator3?: number | null
    biayainstrumen?: number | null
    biayadokter_anak?: number | null
    biayaperawaat_resusitas?: number | null
    biayadokter_anestesi?: number | null
    biayaasisten_anestesi?: number | null
    biayaasisten_anestesi2?: number | null
    biayabidan?: number | null
    biayabidan2?: number | null
    biayabidan3?: number | null
    biayaperawat_luar?: number | null
    biayaalat?: number | null
    biayasewaok?: number | null
    akomodasi?: number | null
    bagian_rs?: number | null
    biaya_omloop?: number | null
    biaya_omloop2?: number | null
    biaya_omloop3?: number | null
    biaya_omloop4?: number | null
    biaya_omloop5?: number | null
    biayasarpras?: number | null
    biaya_dokter_pjanak?: number | null
    biaya_dokter_umum?: number | null
    status?: string | null
  }

  export type OperasiUncheckedCreateInput = {
    no_rawat: string
    tgl_operasi: Date | string
    jenis_anasthesi?: string | null
    kategori?: string | null
    operator1: string
    operator2?: string | null
    operator3?: string | null
    asisten_operator1?: string | null
    asisten_operator2?: string | null
    asisten_operator3?: string | null
    instrumen?: string | null
    dokter_anak?: string | null
    perawaat_resusitas?: string | null
    dokter_anestesi?: string | null
    asisten_anestesi?: string | null
    asisten_anestesi2?: string | null
    bidan?: string | null
    bidan2?: string | null
    bidan3?: string | null
    perawat_luar?: string | null
    omloop?: string | null
    omloop2?: string | null
    omloop3?: string | null
    omloop4?: string | null
    omloop5?: string | null
    dokter_pjanak?: string | null
    dokter_umum?: string | null
    kode_paket: string
    biayaoperator1?: number | null
    biayaoperator2?: number | null
    biayaoperator3?: number | null
    biayaasisten_operator1?: number | null
    biayaasisten_operator2?: number | null
    biayaasisten_operator3?: number | null
    biayainstrumen?: number | null
    biayadokter_anak?: number | null
    biayaperawaat_resusitas?: number | null
    biayadokter_anestesi?: number | null
    biayaasisten_anestesi?: number | null
    biayaasisten_anestesi2?: number | null
    biayabidan?: number | null
    biayabidan2?: number | null
    biayabidan3?: number | null
    biayaperawat_luar?: number | null
    biayaalat?: number | null
    biayasewaok?: number | null
    akomodasi?: number | null
    bagian_rs?: number | null
    biaya_omloop?: number | null
    biaya_omloop2?: number | null
    biaya_omloop3?: number | null
    biaya_omloop4?: number | null
    biaya_omloop5?: number | null
    biayasarpras?: number | null
    biaya_dokter_pjanak?: number | null
    biaya_dokter_umum?: number | null
    status?: string | null
  }

  export type OperasiUpdateInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_operasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jenis_anasthesi?: NullableStringFieldUpdateOperationsInput | string | null
    kategori?: NullableStringFieldUpdateOperationsInput | string | null
    operator1?: StringFieldUpdateOperationsInput | string
    operator2?: NullableStringFieldUpdateOperationsInput | string | null
    operator3?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator1?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator2?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator3?: NullableStringFieldUpdateOperationsInput | string | null
    instrumen?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_anak?: NullableStringFieldUpdateOperationsInput | string | null
    perawaat_resusitas?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_anestesi?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_anestesi?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_anestesi2?: NullableStringFieldUpdateOperationsInput | string | null
    bidan?: NullableStringFieldUpdateOperationsInput | string | null
    bidan2?: NullableStringFieldUpdateOperationsInput | string | null
    bidan3?: NullableStringFieldUpdateOperationsInput | string | null
    perawat_luar?: NullableStringFieldUpdateOperationsInput | string | null
    omloop?: NullableStringFieldUpdateOperationsInput | string | null
    omloop2?: NullableStringFieldUpdateOperationsInput | string | null
    omloop3?: NullableStringFieldUpdateOperationsInput | string | null
    omloop4?: NullableStringFieldUpdateOperationsInput | string | null
    omloop5?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_pjanak?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_umum?: NullableStringFieldUpdateOperationsInput | string | null
    kode_paket?: StringFieldUpdateOperationsInput | string
    biayaoperator1?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaoperator2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaoperator3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator1?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayainstrumen?: NullableFloatFieldUpdateOperationsInput | number | null
    biayadokter_anak?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaperawaat_resusitas?: NullableFloatFieldUpdateOperationsInput | number | null
    biayadokter_anestesi?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_anestesi?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_anestesi2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaperawat_luar?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaalat?: NullableFloatFieldUpdateOperationsInput | number | null
    biayasewaok?: NullableFloatFieldUpdateOperationsInput | number | null
    akomodasi?: NullableFloatFieldUpdateOperationsInput | number | null
    bagian_rs?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop2?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop3?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop4?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop5?: NullableFloatFieldUpdateOperationsInput | number | null
    biayasarpras?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_dokter_pjanak?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_dokter_umum?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OperasiUncheckedUpdateInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_operasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jenis_anasthesi?: NullableStringFieldUpdateOperationsInput | string | null
    kategori?: NullableStringFieldUpdateOperationsInput | string | null
    operator1?: StringFieldUpdateOperationsInput | string
    operator2?: NullableStringFieldUpdateOperationsInput | string | null
    operator3?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator1?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator2?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator3?: NullableStringFieldUpdateOperationsInput | string | null
    instrumen?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_anak?: NullableStringFieldUpdateOperationsInput | string | null
    perawaat_resusitas?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_anestesi?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_anestesi?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_anestesi2?: NullableStringFieldUpdateOperationsInput | string | null
    bidan?: NullableStringFieldUpdateOperationsInput | string | null
    bidan2?: NullableStringFieldUpdateOperationsInput | string | null
    bidan3?: NullableStringFieldUpdateOperationsInput | string | null
    perawat_luar?: NullableStringFieldUpdateOperationsInput | string | null
    omloop?: NullableStringFieldUpdateOperationsInput | string | null
    omloop2?: NullableStringFieldUpdateOperationsInput | string | null
    omloop3?: NullableStringFieldUpdateOperationsInput | string | null
    omloop4?: NullableStringFieldUpdateOperationsInput | string | null
    omloop5?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_pjanak?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_umum?: NullableStringFieldUpdateOperationsInput | string | null
    kode_paket?: StringFieldUpdateOperationsInput | string
    biayaoperator1?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaoperator2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaoperator3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator1?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayainstrumen?: NullableFloatFieldUpdateOperationsInput | number | null
    biayadokter_anak?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaperawaat_resusitas?: NullableFloatFieldUpdateOperationsInput | number | null
    biayadokter_anestesi?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_anestesi?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_anestesi2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaperawat_luar?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaalat?: NullableFloatFieldUpdateOperationsInput | number | null
    biayasewaok?: NullableFloatFieldUpdateOperationsInput | number | null
    akomodasi?: NullableFloatFieldUpdateOperationsInput | number | null
    bagian_rs?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop2?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop3?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop4?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop5?: NullableFloatFieldUpdateOperationsInput | number | null
    biayasarpras?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_dokter_pjanak?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_dokter_umum?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OperasiCreateManyInput = {
    no_rawat: string
    tgl_operasi: Date | string
    jenis_anasthesi?: string | null
    kategori?: string | null
    operator1: string
    operator2?: string | null
    operator3?: string | null
    asisten_operator1?: string | null
    asisten_operator2?: string | null
    asisten_operator3?: string | null
    instrumen?: string | null
    dokter_anak?: string | null
    perawaat_resusitas?: string | null
    dokter_anestesi?: string | null
    asisten_anestesi?: string | null
    asisten_anestesi2?: string | null
    bidan?: string | null
    bidan2?: string | null
    bidan3?: string | null
    perawat_luar?: string | null
    omloop?: string | null
    omloop2?: string | null
    omloop3?: string | null
    omloop4?: string | null
    omloop5?: string | null
    dokter_pjanak?: string | null
    dokter_umum?: string | null
    kode_paket: string
    biayaoperator1?: number | null
    biayaoperator2?: number | null
    biayaoperator3?: number | null
    biayaasisten_operator1?: number | null
    biayaasisten_operator2?: number | null
    biayaasisten_operator3?: number | null
    biayainstrumen?: number | null
    biayadokter_anak?: number | null
    biayaperawaat_resusitas?: number | null
    biayadokter_anestesi?: number | null
    biayaasisten_anestesi?: number | null
    biayaasisten_anestesi2?: number | null
    biayabidan?: number | null
    biayabidan2?: number | null
    biayabidan3?: number | null
    biayaperawat_luar?: number | null
    biayaalat?: number | null
    biayasewaok?: number | null
    akomodasi?: number | null
    bagian_rs?: number | null
    biaya_omloop?: number | null
    biaya_omloop2?: number | null
    biaya_omloop3?: number | null
    biaya_omloop4?: number | null
    biaya_omloop5?: number | null
    biayasarpras?: number | null
    biaya_dokter_pjanak?: number | null
    biaya_dokter_umum?: number | null
    status?: string | null
  }

  export type OperasiUpdateManyMutationInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_operasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jenis_anasthesi?: NullableStringFieldUpdateOperationsInput | string | null
    kategori?: NullableStringFieldUpdateOperationsInput | string | null
    operator1?: StringFieldUpdateOperationsInput | string
    operator2?: NullableStringFieldUpdateOperationsInput | string | null
    operator3?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator1?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator2?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator3?: NullableStringFieldUpdateOperationsInput | string | null
    instrumen?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_anak?: NullableStringFieldUpdateOperationsInput | string | null
    perawaat_resusitas?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_anestesi?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_anestesi?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_anestesi2?: NullableStringFieldUpdateOperationsInput | string | null
    bidan?: NullableStringFieldUpdateOperationsInput | string | null
    bidan2?: NullableStringFieldUpdateOperationsInput | string | null
    bidan3?: NullableStringFieldUpdateOperationsInput | string | null
    perawat_luar?: NullableStringFieldUpdateOperationsInput | string | null
    omloop?: NullableStringFieldUpdateOperationsInput | string | null
    omloop2?: NullableStringFieldUpdateOperationsInput | string | null
    omloop3?: NullableStringFieldUpdateOperationsInput | string | null
    omloop4?: NullableStringFieldUpdateOperationsInput | string | null
    omloop5?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_pjanak?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_umum?: NullableStringFieldUpdateOperationsInput | string | null
    kode_paket?: StringFieldUpdateOperationsInput | string
    biayaoperator1?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaoperator2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaoperator3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator1?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayainstrumen?: NullableFloatFieldUpdateOperationsInput | number | null
    biayadokter_anak?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaperawaat_resusitas?: NullableFloatFieldUpdateOperationsInput | number | null
    biayadokter_anestesi?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_anestesi?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_anestesi2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaperawat_luar?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaalat?: NullableFloatFieldUpdateOperationsInput | number | null
    biayasewaok?: NullableFloatFieldUpdateOperationsInput | number | null
    akomodasi?: NullableFloatFieldUpdateOperationsInput | number | null
    bagian_rs?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop2?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop3?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop4?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop5?: NullableFloatFieldUpdateOperationsInput | number | null
    biayasarpras?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_dokter_pjanak?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_dokter_umum?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OperasiUncheckedUpdateManyInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_operasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jenis_anasthesi?: NullableStringFieldUpdateOperationsInput | string | null
    kategori?: NullableStringFieldUpdateOperationsInput | string | null
    operator1?: StringFieldUpdateOperationsInput | string
    operator2?: NullableStringFieldUpdateOperationsInput | string | null
    operator3?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator1?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator2?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_operator3?: NullableStringFieldUpdateOperationsInput | string | null
    instrumen?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_anak?: NullableStringFieldUpdateOperationsInput | string | null
    perawaat_resusitas?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_anestesi?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_anestesi?: NullableStringFieldUpdateOperationsInput | string | null
    asisten_anestesi2?: NullableStringFieldUpdateOperationsInput | string | null
    bidan?: NullableStringFieldUpdateOperationsInput | string | null
    bidan2?: NullableStringFieldUpdateOperationsInput | string | null
    bidan3?: NullableStringFieldUpdateOperationsInput | string | null
    perawat_luar?: NullableStringFieldUpdateOperationsInput | string | null
    omloop?: NullableStringFieldUpdateOperationsInput | string | null
    omloop2?: NullableStringFieldUpdateOperationsInput | string | null
    omloop3?: NullableStringFieldUpdateOperationsInput | string | null
    omloop4?: NullableStringFieldUpdateOperationsInput | string | null
    omloop5?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_pjanak?: NullableStringFieldUpdateOperationsInput | string | null
    dokter_umum?: NullableStringFieldUpdateOperationsInput | string | null
    kode_paket?: StringFieldUpdateOperationsInput | string
    biayaoperator1?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaoperator2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaoperator3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator1?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_operator3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayainstrumen?: NullableFloatFieldUpdateOperationsInput | number | null
    biayadokter_anak?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaperawaat_resusitas?: NullableFloatFieldUpdateOperationsInput | number | null
    biayadokter_anestesi?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_anestesi?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaasisten_anestesi2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan2?: NullableFloatFieldUpdateOperationsInput | number | null
    biayabidan3?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaperawat_luar?: NullableFloatFieldUpdateOperationsInput | number | null
    biayaalat?: NullableFloatFieldUpdateOperationsInput | number | null
    biayasewaok?: NullableFloatFieldUpdateOperationsInput | number | null
    akomodasi?: NullableFloatFieldUpdateOperationsInput | number | null
    bagian_rs?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop2?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop3?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop4?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_omloop5?: NullableFloatFieldUpdateOperationsInput | number | null
    biayasarpras?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_dokter_pjanak?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya_dokter_umum?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OpnameCreateInput = {
    kode_brng: string
    h_beli?: number | null
    tanggal: Date | string
    stok?: number | null
    real?: number | null
    selisih?: number | null
    nomihilang?: number | null
    lebih?: number | null
    nomilebih?: number | null
    keterangan?: string | null
    kd_bangsal: string
    no_batch: string
    no_faktur: string
  }

  export type OpnameUncheckedCreateInput = {
    kode_brng: string
    h_beli?: number | null
    tanggal: Date | string
    stok?: number | null
    real?: number | null
    selisih?: number | null
    nomihilang?: number | null
    lebih?: number | null
    nomilebih?: number | null
    keterangan?: string | null
    kd_bangsal: string
    no_batch: string
    no_faktur: string
  }

  export type OpnameUpdateInput = {
    kode_brng?: StringFieldUpdateOperationsInput | string
    h_beli?: NullableFloatFieldUpdateOperationsInput | number | null
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    stok?: NullableFloatFieldUpdateOperationsInput | number | null
    real?: NullableFloatFieldUpdateOperationsInput | number | null
    selisih?: NullableFloatFieldUpdateOperationsInput | number | null
    nomihilang?: NullableFloatFieldUpdateOperationsInput | number | null
    lebih?: NullableFloatFieldUpdateOperationsInput | number | null
    nomilebih?: NullableFloatFieldUpdateOperationsInput | number | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kd_bangsal?: StringFieldUpdateOperationsInput | string
    no_batch?: StringFieldUpdateOperationsInput | string
    no_faktur?: StringFieldUpdateOperationsInput | string
  }

  export type OpnameUncheckedUpdateInput = {
    kode_brng?: StringFieldUpdateOperationsInput | string
    h_beli?: NullableFloatFieldUpdateOperationsInput | number | null
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    stok?: NullableFloatFieldUpdateOperationsInput | number | null
    real?: NullableFloatFieldUpdateOperationsInput | number | null
    selisih?: NullableFloatFieldUpdateOperationsInput | number | null
    nomihilang?: NullableFloatFieldUpdateOperationsInput | number | null
    lebih?: NullableFloatFieldUpdateOperationsInput | number | null
    nomilebih?: NullableFloatFieldUpdateOperationsInput | number | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kd_bangsal?: StringFieldUpdateOperationsInput | string
    no_batch?: StringFieldUpdateOperationsInput | string
    no_faktur?: StringFieldUpdateOperationsInput | string
  }

  export type OpnameCreateManyInput = {
    kode_brng: string
    h_beli?: number | null
    tanggal: Date | string
    stok?: number | null
    real?: number | null
    selisih?: number | null
    nomihilang?: number | null
    lebih?: number | null
    nomilebih?: number | null
    keterangan?: string | null
    kd_bangsal: string
    no_batch: string
    no_faktur: string
  }

  export type OpnameUpdateManyMutationInput = {
    kode_brng?: StringFieldUpdateOperationsInput | string
    h_beli?: NullableFloatFieldUpdateOperationsInput | number | null
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    stok?: NullableFloatFieldUpdateOperationsInput | number | null
    real?: NullableFloatFieldUpdateOperationsInput | number | null
    selisih?: NullableFloatFieldUpdateOperationsInput | number | null
    nomihilang?: NullableFloatFieldUpdateOperationsInput | number | null
    lebih?: NullableFloatFieldUpdateOperationsInput | number | null
    nomilebih?: NullableFloatFieldUpdateOperationsInput | number | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kd_bangsal?: StringFieldUpdateOperationsInput | string
    no_batch?: StringFieldUpdateOperationsInput | string
    no_faktur?: StringFieldUpdateOperationsInput | string
  }

  export type OpnameUncheckedUpdateManyInput = {
    kode_brng?: StringFieldUpdateOperationsInput | string
    h_beli?: NullableFloatFieldUpdateOperationsInput | number | null
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    stok?: NullableFloatFieldUpdateOperationsInput | number | null
    real?: NullableFloatFieldUpdateOperationsInput | number | null
    selisih?: NullableFloatFieldUpdateOperationsInput | number | null
    nomihilang?: NullableFloatFieldUpdateOperationsInput | number | null
    lebih?: NullableFloatFieldUpdateOperationsInput | number | null
    nomilebih?: NullableFloatFieldUpdateOperationsInput | number | null
    keterangan?: NullableStringFieldUpdateOperationsInput | string | null
    kd_bangsal?: StringFieldUpdateOperationsInput | string
    no_batch?: StringFieldUpdateOperationsInput | string
    no_faktur?: StringFieldUpdateOperationsInput | string
  }

  export type PeriksaLabCreateInput = {
    no_rawat: string
    nip?: string | null
    kd_jenis_prw: string
    tgl_periksa: Date | string
    jam: Date | string
    dokter_perujuk?: string | null
    bagian_rs?: number | null
    bhp?: number | null
    tarif_perujuk?: number | null
    tarif_tindakan_dokter?: number | null
    tarif_tindakan_petugas?: number | null
    kso?: number | null
    menejemen?: number | null
    biaya?: number | null
    kd_dokter?: string | null
    status?: $Enums.StatusPeriksaLab | null
    kategori?: $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabUncheckedCreateInput = {
    no_rawat: string
    nip?: string | null
    kd_jenis_prw: string
    tgl_periksa: Date | string
    jam: Date | string
    dokter_perujuk?: string | null
    bagian_rs?: number | null
    bhp?: number | null
    tarif_perujuk?: number | null
    tarif_tindakan_dokter?: number | null
    tarif_tindakan_petugas?: number | null
    kso?: number | null
    menejemen?: number | null
    biaya?: number | null
    kd_dokter?: string | null
    status?: $Enums.StatusPeriksaLab | null
    kategori?: $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabUpdateInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    nip?: NullableStringFieldUpdateOperationsInput | string | null
    kd_jenis_prw?: StringFieldUpdateOperationsInput | string
    tgl_periksa?: DateTimeFieldUpdateOperationsInput | Date | string
    jam?: DateTimeFieldUpdateOperationsInput | Date | string
    dokter_perujuk?: NullableStringFieldUpdateOperationsInput | string | null
    bagian_rs?: NullableFloatFieldUpdateOperationsInput | number | null
    bhp?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_perujuk?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_tindakan_dokter?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_tindakan_petugas?: NullableFloatFieldUpdateOperationsInput | number | null
    kso?: NullableFloatFieldUpdateOperationsInput | number | null
    menejemen?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya?: NullableFloatFieldUpdateOperationsInput | number | null
    kd_dokter?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumStatusPeriksaLabFieldUpdateOperationsInput | $Enums.StatusPeriksaLab | null
    kategori?: NullableEnumKategoriPeriksaLabFieldUpdateOperationsInput | $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabUncheckedUpdateInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    nip?: NullableStringFieldUpdateOperationsInput | string | null
    kd_jenis_prw?: StringFieldUpdateOperationsInput | string
    tgl_periksa?: DateTimeFieldUpdateOperationsInput | Date | string
    jam?: DateTimeFieldUpdateOperationsInput | Date | string
    dokter_perujuk?: NullableStringFieldUpdateOperationsInput | string | null
    bagian_rs?: NullableFloatFieldUpdateOperationsInput | number | null
    bhp?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_perujuk?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_tindakan_dokter?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_tindakan_petugas?: NullableFloatFieldUpdateOperationsInput | number | null
    kso?: NullableFloatFieldUpdateOperationsInput | number | null
    menejemen?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya?: NullableFloatFieldUpdateOperationsInput | number | null
    kd_dokter?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumStatusPeriksaLabFieldUpdateOperationsInput | $Enums.StatusPeriksaLab | null
    kategori?: NullableEnumKategoriPeriksaLabFieldUpdateOperationsInput | $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabCreateManyInput = {
    no_rawat: string
    nip?: string | null
    kd_jenis_prw: string
    tgl_periksa: Date | string
    jam: Date | string
    dokter_perujuk?: string | null
    bagian_rs?: number | null
    bhp?: number | null
    tarif_perujuk?: number | null
    tarif_tindakan_dokter?: number | null
    tarif_tindakan_petugas?: number | null
    kso?: number | null
    menejemen?: number | null
    biaya?: number | null
    kd_dokter?: string | null
    status?: $Enums.StatusPeriksaLab | null
    kategori?: $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabUpdateManyMutationInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    nip?: NullableStringFieldUpdateOperationsInput | string | null
    kd_jenis_prw?: StringFieldUpdateOperationsInput | string
    tgl_periksa?: DateTimeFieldUpdateOperationsInput | Date | string
    jam?: DateTimeFieldUpdateOperationsInput | Date | string
    dokter_perujuk?: NullableStringFieldUpdateOperationsInput | string | null
    bagian_rs?: NullableFloatFieldUpdateOperationsInput | number | null
    bhp?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_perujuk?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_tindakan_dokter?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_tindakan_petugas?: NullableFloatFieldUpdateOperationsInput | number | null
    kso?: NullableFloatFieldUpdateOperationsInput | number | null
    menejemen?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya?: NullableFloatFieldUpdateOperationsInput | number | null
    kd_dokter?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumStatusPeriksaLabFieldUpdateOperationsInput | $Enums.StatusPeriksaLab | null
    kategori?: NullableEnumKategoriPeriksaLabFieldUpdateOperationsInput | $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabUncheckedUpdateManyInput = {
    no_rawat?: StringFieldUpdateOperationsInput | string
    nip?: NullableStringFieldUpdateOperationsInput | string | null
    kd_jenis_prw?: StringFieldUpdateOperationsInput | string
    tgl_periksa?: DateTimeFieldUpdateOperationsInput | Date | string
    jam?: DateTimeFieldUpdateOperationsInput | Date | string
    dokter_perujuk?: NullableStringFieldUpdateOperationsInput | string | null
    bagian_rs?: NullableFloatFieldUpdateOperationsInput | number | null
    bhp?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_perujuk?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_tindakan_dokter?: NullableFloatFieldUpdateOperationsInput | number | null
    tarif_tindakan_petugas?: NullableFloatFieldUpdateOperationsInput | number | null
    kso?: NullableFloatFieldUpdateOperationsInput | number | null
    menejemen?: NullableFloatFieldUpdateOperationsInput | number | null
    biaya?: NullableFloatFieldUpdateOperationsInput | number | null
    kd_dokter?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumStatusPeriksaLabFieldUpdateOperationsInput | $Enums.StatusPeriksaLab | null
    kategori?: NullableEnumKategoriPeriksaLabFieldUpdateOperationsInput | $Enums.KategoriPeriksaLab | null
  }

  export type PetugasCreateInput = {
    nip: string
    nama: string
    jk: $Enums.JenisKelamin
    tmpLahir?: string | null
    tglLahir?: Date | string | null
    golDarah?: $Enums.GolDarah | null
    agama?: string | null
    sttsNikah?: $Enums.StatusNikah | null
    alamat?: string | null
    kdJbtn?: string | null
    noTelp?: string | null
    email?: string | null
    status?: $Enums.StatusPetugas | null
  }

  export type PetugasUncheckedCreateInput = {
    nip: string
    nama: string
    jk: $Enums.JenisKelamin
    tmpLahir?: string | null
    tglLahir?: Date | string | null
    golDarah?: $Enums.GolDarah | null
    agama?: string | null
    sttsNikah?: $Enums.StatusNikah | null
    alamat?: string | null
    kdJbtn?: string | null
    noTelp?: string | null
    email?: string | null
    status?: $Enums.StatusPetugas | null
  }

  export type PetugasUpdateInput = {
    nip?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jk?: EnumJenisKelaminFieldUpdateOperationsInput | $Enums.JenisKelamin
    tmpLahir?: NullableStringFieldUpdateOperationsInput | string | null
    tglLahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    golDarah?: NullableEnumGolDarahFieldUpdateOperationsInput | $Enums.GolDarah | null
    agama?: NullableStringFieldUpdateOperationsInput | string | null
    sttsNikah?: NullableEnumStatusNikahFieldUpdateOperationsInput | $Enums.StatusNikah | null
    alamat?: NullableStringFieldUpdateOperationsInput | string | null
    kdJbtn?: NullableStringFieldUpdateOperationsInput | string | null
    noTelp?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumStatusPetugasFieldUpdateOperationsInput | $Enums.StatusPetugas | null
  }

  export type PetugasUncheckedUpdateInput = {
    nip?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jk?: EnumJenisKelaminFieldUpdateOperationsInput | $Enums.JenisKelamin
    tmpLahir?: NullableStringFieldUpdateOperationsInput | string | null
    tglLahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    golDarah?: NullableEnumGolDarahFieldUpdateOperationsInput | $Enums.GolDarah | null
    agama?: NullableStringFieldUpdateOperationsInput | string | null
    sttsNikah?: NullableEnumStatusNikahFieldUpdateOperationsInput | $Enums.StatusNikah | null
    alamat?: NullableStringFieldUpdateOperationsInput | string | null
    kdJbtn?: NullableStringFieldUpdateOperationsInput | string | null
    noTelp?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumStatusPetugasFieldUpdateOperationsInput | $Enums.StatusPetugas | null
  }

  export type PetugasCreateManyInput = {
    nip: string
    nama: string
    jk: $Enums.JenisKelamin
    tmpLahir?: string | null
    tglLahir?: Date | string | null
    golDarah?: $Enums.GolDarah | null
    agama?: string | null
    sttsNikah?: $Enums.StatusNikah | null
    alamat?: string | null
    kdJbtn?: string | null
    noTelp?: string | null
    email?: string | null
    status?: $Enums.StatusPetugas | null
  }

  export type PetugasUpdateManyMutationInput = {
    nip?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jk?: EnumJenisKelaminFieldUpdateOperationsInput | $Enums.JenisKelamin
    tmpLahir?: NullableStringFieldUpdateOperationsInput | string | null
    tglLahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    golDarah?: NullableEnumGolDarahFieldUpdateOperationsInput | $Enums.GolDarah | null
    agama?: NullableStringFieldUpdateOperationsInput | string | null
    sttsNikah?: NullableEnumStatusNikahFieldUpdateOperationsInput | $Enums.StatusNikah | null
    alamat?: NullableStringFieldUpdateOperationsInput | string | null
    kdJbtn?: NullableStringFieldUpdateOperationsInput | string | null
    noTelp?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumStatusPetugasFieldUpdateOperationsInput | $Enums.StatusPetugas | null
  }

  export type PetugasUncheckedUpdateManyInput = {
    nip?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jk?: EnumJenisKelaminFieldUpdateOperationsInput | $Enums.JenisKelamin
    tmpLahir?: NullableStringFieldUpdateOperationsInput | string | null
    tglLahir?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    golDarah?: NullableEnumGolDarahFieldUpdateOperationsInput | $Enums.GolDarah | null
    agama?: NullableStringFieldUpdateOperationsInput | string | null
    sttsNikah?: NullableEnumStatusNikahFieldUpdateOperationsInput | $Enums.StatusNikah | null
    alamat?: NullableStringFieldUpdateOperationsInput | string | null
    kdJbtn?: NullableStringFieldUpdateOperationsInput | string | null
    noTelp?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumStatusPetugasFieldUpdateOperationsInput | $Enums.StatusPetugas | null
  }

  export type PoliklinikCreateInput = {
    kd_poli: string
    nm_poli: string
    registrasi: number
    registrasilama: number
    status: $Enums.PoliklinikStatus
  }

  export type PoliklinikUncheckedCreateInput = {
    kd_poli: string
    nm_poli: string
    registrasi: number
    registrasilama: number
    status: $Enums.PoliklinikStatus
  }

  export type PoliklinikUpdateInput = {
    kd_poli?: StringFieldUpdateOperationsInput | string
    nm_poli?: StringFieldUpdateOperationsInput | string
    registrasi?: FloatFieldUpdateOperationsInput | number
    registrasilama?: FloatFieldUpdateOperationsInput | number
    status?: EnumPoliklinikStatusFieldUpdateOperationsInput | $Enums.PoliklinikStatus
  }

  export type PoliklinikUncheckedUpdateInput = {
    kd_poli?: StringFieldUpdateOperationsInput | string
    nm_poli?: StringFieldUpdateOperationsInput | string
    registrasi?: FloatFieldUpdateOperationsInput | number
    registrasilama?: FloatFieldUpdateOperationsInput | number
    status?: EnumPoliklinikStatusFieldUpdateOperationsInput | $Enums.PoliklinikStatus
  }

  export type PoliklinikCreateManyInput = {
    kd_poli: string
    nm_poli: string
    registrasi: number
    registrasilama: number
    status: $Enums.PoliklinikStatus
  }

  export type PoliklinikUpdateManyMutationInput = {
    kd_poli?: StringFieldUpdateOperationsInput | string
    nm_poli?: StringFieldUpdateOperationsInput | string
    registrasi?: FloatFieldUpdateOperationsInput | number
    registrasilama?: FloatFieldUpdateOperationsInput | number
    status?: EnumPoliklinikStatusFieldUpdateOperationsInput | $Enums.PoliklinikStatus
  }

  export type PoliklinikUncheckedUpdateManyInput = {
    kd_poli?: StringFieldUpdateOperationsInput | string
    nm_poli?: StringFieldUpdateOperationsInput | string
    registrasi?: FloatFieldUpdateOperationsInput | number
    registrasilama?: FloatFieldUpdateOperationsInput | number
    status?: EnumPoliklinikStatusFieldUpdateOperationsInput | $Enums.PoliklinikStatus
  }

  export type RegPeriksaCreateInput = {
    no_reg: string
    no_rawat: string
    tgl_registrasi: Date | string
    jam_reg: Date | string
    kd_dokter: string
    no_rkm_medis: string
    kd_poli: string
    p_jawab: string
    almt_pj: string
    hubunganpj: string
    biaya_reg: number
    stts: $Enums.StatusRegPeriksa
    stts_daftar: $Enums.StatusDaftar
    status_lanjut: $Enums.StatusLanjut
    kd_pj: string
    umurdaftar: number
    sttsumur: $Enums.StatusUmur
    status_bayar: $Enums.StatusBayar
    status_poli: $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanCreateNestedManyWithoutRegPeriksaInput
    detailNotaInap?: DetailNotaInapCreateNestedManyWithoutRegPeriksaInput
  }

  export type RegPeriksaUncheckedCreateInput = {
    no_reg: string
    no_rawat: string
    tgl_registrasi: Date | string
    jam_reg: Date | string
    kd_dokter: string
    no_rkm_medis: string
    kd_poli: string
    p_jawab: string
    almt_pj: string
    hubunganpj: string
    biaya_reg: number
    stts: $Enums.StatusRegPeriksa
    stts_daftar: $Enums.StatusDaftar
    status_lanjut: $Enums.StatusLanjut
    kd_pj: string
    umurdaftar: number
    sttsumur: $Enums.StatusUmur
    status_bayar: $Enums.StatusBayar
    status_poli: $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanUncheckedCreateNestedManyWithoutRegPeriksaInput
    detailNotaInap?: DetailNotaInapUncheckedCreateNestedManyWithoutRegPeriksaInput
  }

  export type RegPeriksaUpdateInput = {
    no_reg?: StringFieldUpdateOperationsInput | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_registrasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_reg?: DateTimeFieldUpdateOperationsInput | Date | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    no_rkm_medis?: StringFieldUpdateOperationsInput | string
    kd_poli?: StringFieldUpdateOperationsInput | string
    p_jawab?: StringFieldUpdateOperationsInput | string
    almt_pj?: StringFieldUpdateOperationsInput | string
    hubunganpj?: StringFieldUpdateOperationsInput | string
    biaya_reg?: FloatFieldUpdateOperationsInput | number
    stts?: EnumStatusRegPeriksaFieldUpdateOperationsInput | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFieldUpdateOperationsInput | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFieldUpdateOperationsInput | $Enums.StatusLanjut
    kd_pj?: StringFieldUpdateOperationsInput | string
    umurdaftar?: IntFieldUpdateOperationsInput | number
    sttsumur?: EnumStatusUmurFieldUpdateOperationsInput | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFieldUpdateOperationsInput | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFieldUpdateOperationsInput | $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanUpdateManyWithoutRegPeriksaNestedInput
    detailNotaInap?: DetailNotaInapUpdateManyWithoutRegPeriksaNestedInput
  }

  export type RegPeriksaUncheckedUpdateInput = {
    no_reg?: StringFieldUpdateOperationsInput | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_registrasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_reg?: DateTimeFieldUpdateOperationsInput | Date | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    no_rkm_medis?: StringFieldUpdateOperationsInput | string
    kd_poli?: StringFieldUpdateOperationsInput | string
    p_jawab?: StringFieldUpdateOperationsInput | string
    almt_pj?: StringFieldUpdateOperationsInput | string
    hubunganpj?: StringFieldUpdateOperationsInput | string
    biaya_reg?: FloatFieldUpdateOperationsInput | number
    stts?: EnumStatusRegPeriksaFieldUpdateOperationsInput | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFieldUpdateOperationsInput | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFieldUpdateOperationsInput | $Enums.StatusLanjut
    kd_pj?: StringFieldUpdateOperationsInput | string
    umurdaftar?: IntFieldUpdateOperationsInput | number
    sttsumur?: EnumStatusUmurFieldUpdateOperationsInput | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFieldUpdateOperationsInput | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFieldUpdateOperationsInput | $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanUncheckedUpdateManyWithoutRegPeriksaNestedInput
    detailNotaInap?: DetailNotaInapUncheckedUpdateManyWithoutRegPeriksaNestedInput
  }

  export type RegPeriksaCreateManyInput = {
    no_reg: string
    no_rawat: string
    tgl_registrasi: Date | string
    jam_reg: Date | string
    kd_dokter: string
    no_rkm_medis: string
    kd_poli: string
    p_jawab: string
    almt_pj: string
    hubunganpj: string
    biaya_reg: number
    stts: $Enums.StatusRegPeriksa
    stts_daftar: $Enums.StatusDaftar
    status_lanjut: $Enums.StatusLanjut
    kd_pj: string
    umurdaftar: number
    sttsumur: $Enums.StatusUmur
    status_bayar: $Enums.StatusBayar
    status_poli: $Enums.StatusPoli
  }

  export type RegPeriksaUpdateManyMutationInput = {
    no_reg?: StringFieldUpdateOperationsInput | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_registrasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_reg?: DateTimeFieldUpdateOperationsInput | Date | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    no_rkm_medis?: StringFieldUpdateOperationsInput | string
    kd_poli?: StringFieldUpdateOperationsInput | string
    p_jawab?: StringFieldUpdateOperationsInput | string
    almt_pj?: StringFieldUpdateOperationsInput | string
    hubunganpj?: StringFieldUpdateOperationsInput | string
    biaya_reg?: FloatFieldUpdateOperationsInput | number
    stts?: EnumStatusRegPeriksaFieldUpdateOperationsInput | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFieldUpdateOperationsInput | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFieldUpdateOperationsInput | $Enums.StatusLanjut
    kd_pj?: StringFieldUpdateOperationsInput | string
    umurdaftar?: IntFieldUpdateOperationsInput | number
    sttsumur?: EnumStatusUmurFieldUpdateOperationsInput | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFieldUpdateOperationsInput | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFieldUpdateOperationsInput | $Enums.StatusPoli
  }

  export type RegPeriksaUncheckedUpdateManyInput = {
    no_reg?: StringFieldUpdateOperationsInput | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_registrasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_reg?: DateTimeFieldUpdateOperationsInput | Date | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    no_rkm_medis?: StringFieldUpdateOperationsInput | string
    kd_poli?: StringFieldUpdateOperationsInput | string
    p_jawab?: StringFieldUpdateOperationsInput | string
    almt_pj?: StringFieldUpdateOperationsInput | string
    hubunganpj?: StringFieldUpdateOperationsInput | string
    biaya_reg?: FloatFieldUpdateOperationsInput | number
    stts?: EnumStatusRegPeriksaFieldUpdateOperationsInput | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFieldUpdateOperationsInput | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFieldUpdateOperationsInput | $Enums.StatusLanjut
    kd_pj?: StringFieldUpdateOperationsInput | string
    umurdaftar?: IntFieldUpdateOperationsInput | number
    sttsumur?: EnumStatusUmurFieldUpdateOperationsInput | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFieldUpdateOperationsInput | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFieldUpdateOperationsInput | $Enums.StatusPoli
  }

  export type ResepObatCreateInput = {
    no_resep: string
    tgl_perawatan: Date | string
    jam: Date | string
    no_rawat: string
    kd_dokter: string
    tgl_peresepan: Date | string
    jam_peresepan: Date | string
    status: $Enums.StatusResepObat
    tgl_penyerahan: Date | string
    jam_penyerahan: Date | string
  }

  export type ResepObatUncheckedCreateInput = {
    no_resep: string
    tgl_perawatan: Date | string
    jam: Date | string
    no_rawat: string
    kd_dokter: string
    tgl_peresepan: Date | string
    jam_peresepan: Date | string
    status: $Enums.StatusResepObat
    tgl_penyerahan: Date | string
    jam_penyerahan: Date | string
  }

  export type ResepObatUpdateInput = {
    no_resep?: StringFieldUpdateOperationsInput | string
    tgl_perawatan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam?: DateTimeFieldUpdateOperationsInput | Date | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    tgl_peresepan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_peresepan?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusResepObatFieldUpdateOperationsInput | $Enums.StatusResepObat
    tgl_penyerahan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_penyerahan?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResepObatUncheckedUpdateInput = {
    no_resep?: StringFieldUpdateOperationsInput | string
    tgl_perawatan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam?: DateTimeFieldUpdateOperationsInput | Date | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    tgl_peresepan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_peresepan?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusResepObatFieldUpdateOperationsInput | $Enums.StatusResepObat
    tgl_penyerahan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_penyerahan?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResepObatCreateManyInput = {
    no_resep: string
    tgl_perawatan: Date | string
    jam: Date | string
    no_rawat: string
    kd_dokter: string
    tgl_peresepan: Date | string
    jam_peresepan: Date | string
    status: $Enums.StatusResepObat
    tgl_penyerahan: Date | string
    jam_penyerahan: Date | string
  }

  export type ResepObatUpdateManyMutationInput = {
    no_resep?: StringFieldUpdateOperationsInput | string
    tgl_perawatan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam?: DateTimeFieldUpdateOperationsInput | Date | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    tgl_peresepan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_peresepan?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusResepObatFieldUpdateOperationsInput | $Enums.StatusResepObat
    tgl_penyerahan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_penyerahan?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResepObatUncheckedUpdateManyInput = {
    no_resep?: StringFieldUpdateOperationsInput | string
    tgl_perawatan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam?: DateTimeFieldUpdateOperationsInput | Date | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    tgl_peresepan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_peresepan?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumStatusResepObatFieldUpdateOperationsInput | $Enums.StatusResepObat
    tgl_penyerahan?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_penyerahan?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RuangOkCreateInput = {
    kd_ruang_ok: string
    nm_ruang_ok: string
  }

  export type RuangOkUncheckedCreateInput = {
    kd_ruang_ok: string
    nm_ruang_ok: string
  }

  export type RuangOkUpdateInput = {
    kd_ruang_ok?: StringFieldUpdateOperationsInput | string
    nm_ruang_ok?: StringFieldUpdateOperationsInput | string
  }

  export type RuangOkUncheckedUpdateInput = {
    kd_ruang_ok?: StringFieldUpdateOperationsInput | string
    nm_ruang_ok?: StringFieldUpdateOperationsInput | string
  }

  export type RuangOkCreateManyInput = {
    kd_ruang_ok: string
    nm_ruang_ok: string
  }

  export type RuangOkUpdateManyMutationInput = {
    kd_ruang_ok?: StringFieldUpdateOperationsInput | string
    nm_ruang_ok?: StringFieldUpdateOperationsInput | string
  }

  export type RuangOkUncheckedUpdateManyInput = {
    kd_ruang_ok?: StringFieldUpdateOperationsInput | string
    nm_ruang_ok?: StringFieldUpdateOperationsInput | string
  }

  export type TelaahFarmasiCreateInput = {
    no_resep: string
    resep_identifikasi_pasien?: $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: string | null
    resep_tepat_obat?: $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: string | null
    resep_tepat_dosis?: $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: string | null
    resep_tepat_cara_pemberian?: $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: string | null
    resep_tepat_waktu_pemberian?: $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: string | null
    resep_ada_tidak_duplikasi_obat?: $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: string | null
    resep_interaksi_obat?: $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: string | null
    resep_kontra_indikasi_obat?: $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: string | null
    obat_tepat_pasien?: $Enums.TelaahStatus | null
    obat_tepat_obat?: $Enums.TelaahStatus | null
    obat_tepat_dosis?: $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: $Enums.TelaahStatus | null
    nip?: string | null
  }

  export type TelaahFarmasiUncheckedCreateInput = {
    no_resep: string
    resep_identifikasi_pasien?: $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: string | null
    resep_tepat_obat?: $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: string | null
    resep_tepat_dosis?: $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: string | null
    resep_tepat_cara_pemberian?: $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: string | null
    resep_tepat_waktu_pemberian?: $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: string | null
    resep_ada_tidak_duplikasi_obat?: $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: string | null
    resep_interaksi_obat?: $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: string | null
    resep_kontra_indikasi_obat?: $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: string | null
    obat_tepat_pasien?: $Enums.TelaahStatus | null
    obat_tepat_obat?: $Enums.TelaahStatus | null
    obat_tepat_dosis?: $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: $Enums.TelaahStatus | null
    nip?: string | null
  }

  export type TelaahFarmasiUpdateInput = {
    no_resep?: StringFieldUpdateOperationsInput | string
    resep_identifikasi_pasien?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_dosis?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_cara_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_waktu_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: NullableStringFieldUpdateOperationsInput | string | null
    resep_ada_tidak_duplikasi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_interaksi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_kontra_indikasi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    obat_tepat_pasien?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_dosis?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    nip?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TelaahFarmasiUncheckedUpdateInput = {
    no_resep?: StringFieldUpdateOperationsInput | string
    resep_identifikasi_pasien?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_dosis?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_cara_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_waktu_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: NullableStringFieldUpdateOperationsInput | string | null
    resep_ada_tidak_duplikasi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_interaksi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_kontra_indikasi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    obat_tepat_pasien?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_dosis?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    nip?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TelaahFarmasiCreateManyInput = {
    no_resep: string
    resep_identifikasi_pasien?: $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: string | null
    resep_tepat_obat?: $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: string | null
    resep_tepat_dosis?: $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: string | null
    resep_tepat_cara_pemberian?: $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: string | null
    resep_tepat_waktu_pemberian?: $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: string | null
    resep_ada_tidak_duplikasi_obat?: $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: string | null
    resep_interaksi_obat?: $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: string | null
    resep_kontra_indikasi_obat?: $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: string | null
    obat_tepat_pasien?: $Enums.TelaahStatus | null
    obat_tepat_obat?: $Enums.TelaahStatus | null
    obat_tepat_dosis?: $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: $Enums.TelaahStatus | null
    nip?: string | null
  }

  export type TelaahFarmasiUpdateManyMutationInput = {
    no_resep?: StringFieldUpdateOperationsInput | string
    resep_identifikasi_pasien?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_dosis?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_cara_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_waktu_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: NullableStringFieldUpdateOperationsInput | string | null
    resep_ada_tidak_duplikasi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_interaksi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_kontra_indikasi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    obat_tepat_pasien?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_dosis?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    nip?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TelaahFarmasiUncheckedUpdateManyInput = {
    no_resep?: StringFieldUpdateOperationsInput | string
    resep_identifikasi_pasien?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_identifikasi_pasien?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_dosis?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_dosis?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_cara_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_cara_pemberian?: NullableStringFieldUpdateOperationsInput | string | null
    resep_tepat_waktu_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_tepat_waktu_pemberian?: NullableStringFieldUpdateOperationsInput | string | null
    resep_ada_tidak_duplikasi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_ada_tidak_duplikasi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_interaksi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_interaksi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    resep_kontra_indikasi_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    resep_ket_kontra_indikasi_obat?: NullableStringFieldUpdateOperationsInput | string | null
    obat_tepat_pasien?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_obat?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_dosis?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_cara_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    obat_tepat_waktu_pemberian?: NullableEnumTelaahStatusFieldUpdateOperationsInput | $Enums.TelaahStatus | null
    nip?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type EnumStatusBookingOperasiFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBookingOperasi | EnumStatusBookingOperasiFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBookingOperasi[]
    notIn?: $Enums.StatusBookingOperasi[]
    not?: NestedEnumStatusBookingOperasiFilter<$PrismaModel> | $Enums.StatusBookingOperasi
  }

  export type booking_operasiOrderByRelevanceInput = {
    fields: booking_operasiOrderByRelevanceFieldEnum | booking_operasiOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type booking_operasiNo_rawatKode_paketTanggalJam_mulaiCompoundUniqueInput = {
    no_rawat: string
    kode_paket: string
    tanggal: Date | string
    jam_mulai: Date | string
  }

  export type booking_operasiCountOrderByAggregateInput = {
    no_rawat?: SortOrder
    kode_paket?: SortOrder
    tanggal?: SortOrder
    jam_mulai?: SortOrder
    jam_selesai?: SortOrder
    status?: SortOrder
    kd_dokter?: SortOrder
    kd_ruang_ok?: SortOrder
  }

  export type booking_operasiMaxOrderByAggregateInput = {
    no_rawat?: SortOrder
    kode_paket?: SortOrder
    tanggal?: SortOrder
    jam_mulai?: SortOrder
    jam_selesai?: SortOrder
    status?: SortOrder
    kd_dokter?: SortOrder
    kd_ruang_ok?: SortOrder
  }

  export type booking_operasiMinOrderByAggregateInput = {
    no_rawat?: SortOrder
    kode_paket?: SortOrder
    tanggal?: SortOrder
    jam_mulai?: SortOrder
    jam_selesai?: SortOrder
    status?: SortOrder
    kd_dokter?: SortOrder
    kd_ruang_ok?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumStatusBookingOperasiWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBookingOperasi | EnumStatusBookingOperasiFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBookingOperasi[]
    notIn?: $Enums.StatusBookingOperasi[]
    not?: NestedEnumStatusBookingOperasiWithAggregatesFilter<$PrismaModel> | $Enums.StatusBookingOperasi
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusBookingOperasiFilter<$PrismaModel>
    _max?: NestedEnumStatusBookingOperasiFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type EnumStatusBarangFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBarang | EnumStatusBarangFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBarang[]
    notIn?: $Enums.StatusBarang[]
    not?: NestedEnumStatusBarangFilter<$PrismaModel> | $Enums.StatusBarang
  }

  export type databarangOrderByRelevanceInput = {
    fields: databarangOrderByRelevanceFieldEnum | databarangOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type databarangCountOrderByAggregateInput = {
    kode_brng?: SortOrder
    nama_brng?: SortOrder
    kode_satbesar?: SortOrder
    kode_sat?: SortOrder
    letak_barang?: SortOrder
    dasar?: SortOrder
    h_beli?: SortOrder
    ralan?: SortOrder
    kelas1?: SortOrder
    kelas2?: SortOrder
    kelas3?: SortOrder
    utama?: SortOrder
    vip?: SortOrder
    vvip?: SortOrder
    beliluar?: SortOrder
    jualbebas?: SortOrder
    karyawan?: SortOrder
    stokminimal?: SortOrder
    kdjns?: SortOrder
    isi?: SortOrder
    kapasitas?: SortOrder
    expire?: SortOrder
    status?: SortOrder
    kode_industri?: SortOrder
    kode_kategori?: SortOrder
    kode_golongan?: SortOrder
  }

  export type databarangAvgOrderByAggregateInput = {
    dasar?: SortOrder
    h_beli?: SortOrder
    ralan?: SortOrder
    kelas1?: SortOrder
    kelas2?: SortOrder
    kelas3?: SortOrder
    utama?: SortOrder
    vip?: SortOrder
    vvip?: SortOrder
    beliluar?: SortOrder
    jualbebas?: SortOrder
    karyawan?: SortOrder
    stokminimal?: SortOrder
    isi?: SortOrder
    kapasitas?: SortOrder
  }

  export type databarangMaxOrderByAggregateInput = {
    kode_brng?: SortOrder
    nama_brng?: SortOrder
    kode_satbesar?: SortOrder
    kode_sat?: SortOrder
    letak_barang?: SortOrder
    dasar?: SortOrder
    h_beli?: SortOrder
    ralan?: SortOrder
    kelas1?: SortOrder
    kelas2?: SortOrder
    kelas3?: SortOrder
    utama?: SortOrder
    vip?: SortOrder
    vvip?: SortOrder
    beliluar?: SortOrder
    jualbebas?: SortOrder
    karyawan?: SortOrder
    stokminimal?: SortOrder
    kdjns?: SortOrder
    isi?: SortOrder
    kapasitas?: SortOrder
    expire?: SortOrder
    status?: SortOrder
    kode_industri?: SortOrder
    kode_kategori?: SortOrder
    kode_golongan?: SortOrder
  }

  export type databarangMinOrderByAggregateInput = {
    kode_brng?: SortOrder
    nama_brng?: SortOrder
    kode_satbesar?: SortOrder
    kode_sat?: SortOrder
    letak_barang?: SortOrder
    dasar?: SortOrder
    h_beli?: SortOrder
    ralan?: SortOrder
    kelas1?: SortOrder
    kelas2?: SortOrder
    kelas3?: SortOrder
    utama?: SortOrder
    vip?: SortOrder
    vvip?: SortOrder
    beliluar?: SortOrder
    jualbebas?: SortOrder
    karyawan?: SortOrder
    stokminimal?: SortOrder
    kdjns?: SortOrder
    isi?: SortOrder
    kapasitas?: SortOrder
    expire?: SortOrder
    status?: SortOrder
    kode_industri?: SortOrder
    kode_kategori?: SortOrder
    kode_golongan?: SortOrder
  }

  export type databarangSumOrderByAggregateInput = {
    dasar?: SortOrder
    h_beli?: SortOrder
    ralan?: SortOrder
    kelas1?: SortOrder
    kelas2?: SortOrder
    kelas3?: SortOrder
    utama?: SortOrder
    vip?: SortOrder
    vvip?: SortOrder
    beliluar?: SortOrder
    jualbebas?: SortOrder
    karyawan?: SortOrder
    stokminimal?: SortOrder
    isi?: SortOrder
    kapasitas?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type EnumStatusBarangWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBarang | EnumStatusBarangFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBarang[]
    notIn?: $Enums.StatusBarang[]
    not?: NestedEnumStatusBarangWithAggregatesFilter<$PrismaModel> | $Enums.StatusBarang
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusBarangFilter<$PrismaModel>
    _max?: NestedEnumStatusBarangFilter<$PrismaModel>
  }

  export type EnumCaraMasukFilter<$PrismaModel = never> = {
    equals?: $Enums.CaraMasuk | EnumCaraMasukFieldRefInput<$PrismaModel>
    in?: $Enums.CaraMasuk[]
    notIn?: $Enums.CaraMasuk[]
    not?: NestedEnumCaraMasukFilter<$PrismaModel> | $Enums.CaraMasuk
  }

  export type EnumAlatTransportasiFilter<$PrismaModel = never> = {
    equals?: $Enums.AlatTransportasi | EnumAlatTransportasiFieldRefInput<$PrismaModel>
    in?: $Enums.AlatTransportasi[]
    notIn?: $Enums.AlatTransportasi[]
    not?: NestedEnumAlatTransportasiFilter<$PrismaModel> | $Enums.AlatTransportasi
  }

  export type EnumAlasanKedatanganFilter<$PrismaModel = never> = {
    equals?: $Enums.AlasanKedatangan | EnumAlasanKedatanganFieldRefInput<$PrismaModel>
    in?: $Enums.AlasanKedatangan[]
    notIn?: $Enums.AlasanKedatangan[]
    not?: NestedEnumAlasanKedatanganFilter<$PrismaModel> | $Enums.AlasanKedatangan
  }

  export type DataTriaseIgdOrderByRelevanceInput = {
    fields: DataTriaseIgdOrderByRelevanceFieldEnum | DataTriaseIgdOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type DataTriaseIgdCountOrderByAggregateInput = {
    no_rawat?: SortOrder
    tgl_kunjungan?: SortOrder
    cara_masuk?: SortOrder
    alat_transportasi?: SortOrder
    alasan_kedatangan?: SortOrder
    keterangan_kedatangan?: SortOrder
    kode_kasus?: SortOrder
    tekanan_darah?: SortOrder
    nadi?: SortOrder
    pernapasan?: SortOrder
    suhu?: SortOrder
    saturasi_o2?: SortOrder
    nyeri?: SortOrder
  }

  export type DataTriaseIgdMaxOrderByAggregateInput = {
    no_rawat?: SortOrder
    tgl_kunjungan?: SortOrder
    cara_masuk?: SortOrder
    alat_transportasi?: SortOrder
    alasan_kedatangan?: SortOrder
    keterangan_kedatangan?: SortOrder
    kode_kasus?: SortOrder
    tekanan_darah?: SortOrder
    nadi?: SortOrder
    pernapasan?: SortOrder
    suhu?: SortOrder
    saturasi_o2?: SortOrder
    nyeri?: SortOrder
  }

  export type DataTriaseIgdMinOrderByAggregateInput = {
    no_rawat?: SortOrder
    tgl_kunjungan?: SortOrder
    cara_masuk?: SortOrder
    alat_transportasi?: SortOrder
    alasan_kedatangan?: SortOrder
    keterangan_kedatangan?: SortOrder
    kode_kasus?: SortOrder
    tekanan_darah?: SortOrder
    nadi?: SortOrder
    pernapasan?: SortOrder
    suhu?: SortOrder
    saturasi_o2?: SortOrder
    nyeri?: SortOrder
  }

  export type EnumCaraMasukWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CaraMasuk | EnumCaraMasukFieldRefInput<$PrismaModel>
    in?: $Enums.CaraMasuk[]
    notIn?: $Enums.CaraMasuk[]
    not?: NestedEnumCaraMasukWithAggregatesFilter<$PrismaModel> | $Enums.CaraMasuk
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCaraMasukFilter<$PrismaModel>
    _max?: NestedEnumCaraMasukFilter<$PrismaModel>
  }

  export type EnumAlatTransportasiWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AlatTransportasi | EnumAlatTransportasiFieldRefInput<$PrismaModel>
    in?: $Enums.AlatTransportasi[]
    notIn?: $Enums.AlatTransportasi[]
    not?: NestedEnumAlatTransportasiWithAggregatesFilter<$PrismaModel> | $Enums.AlatTransportasi
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAlatTransportasiFilter<$PrismaModel>
    _max?: NestedEnumAlatTransportasiFilter<$PrismaModel>
  }

  export type EnumAlasanKedatanganWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AlasanKedatangan | EnumAlasanKedatanganFieldRefInput<$PrismaModel>
    in?: $Enums.AlasanKedatangan[]
    notIn?: $Enums.AlasanKedatangan[]
    not?: NestedEnumAlasanKedatanganWithAggregatesFilter<$PrismaModel> | $Enums.AlasanKedatangan
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAlasanKedatanganFilter<$PrismaModel>
    _max?: NestedEnumAlasanKedatanganFilter<$PrismaModel>
  }

  export type RegPeriksaScalarRelationFilter = {
    is?: RegPeriksaWhereInput
    isNot?: RegPeriksaWhereInput
  }

  export type DetailNotaInapOrderByRelevanceInput = {
    fields: DetailNotaInapOrderByRelevanceFieldEnum | DetailNotaInapOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type DetailNotaInapNoRawatNamaBayarCompoundUniqueInput = {
    noRawat: string
    namaBayar: string
  }

  export type DetailNotaInapCountOrderByAggregateInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarPpn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaInapAvgOrderByAggregateInput = {
    besarPpn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaInapMaxOrderByAggregateInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarPpn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaInapMinOrderByAggregateInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarPpn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaInapSumOrderByAggregateInput = {
    besarPpn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaJalanOrderByRelevanceInput = {
    fields: DetailNotaJalanOrderByRelevanceFieldEnum | DetailNotaJalanOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type DetailNotaJalanNoRawatNamaBayarCompoundUniqueInput = {
    noRawat: string
    namaBayar: string
  }

  export type DetailNotaJalanCountOrderByAggregateInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarppn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaJalanAvgOrderByAggregateInput = {
    besarppn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaJalanMaxOrderByAggregateInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarppn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaJalanMinOrderByAggregateInput = {
    noRawat?: SortOrder
    namaBayar?: SortOrder
    besarppn?: SortOrder
    besarBayar?: SortOrder
  }

  export type DetailNotaJalanSumOrderByAggregateInput = {
    besarppn?: SortOrder
    besarBayar?: SortOrder
  }

  export type EnumJenisKelaminFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisKelamin | EnumJenisKelaminFieldRefInput<$PrismaModel>
    in?: $Enums.JenisKelamin[]
    notIn?: $Enums.JenisKelamin[]
    not?: NestedEnumJenisKelaminFilter<$PrismaModel> | $Enums.JenisKelamin
  }

  export type EnumGolonganDarahFilter<$PrismaModel = never> = {
    equals?: $Enums.GolonganDarah | EnumGolonganDarahFieldRefInput<$PrismaModel>
    in?: $Enums.GolonganDarah[]
    notIn?: $Enums.GolonganDarah[]
    not?: NestedEnumGolonganDarahFilter<$PrismaModel> | $Enums.GolonganDarah
  }

  export type EnumStatusNikahFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNikah | EnumStatusNikahFieldRefInput<$PrismaModel>
    in?: $Enums.StatusNikah[]
    notIn?: $Enums.StatusNikah[]
    not?: NestedEnumStatusNikahFilter<$PrismaModel> | $Enums.StatusNikah
  }

  export type EnumStatusDokterFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusDokter | EnumStatusDokterFieldRefInput<$PrismaModel>
    in?: $Enums.StatusDokter[]
    notIn?: $Enums.StatusDokter[]
    not?: NestedEnumStatusDokterFilter<$PrismaModel> | $Enums.StatusDokter
  }

  export type dokterOrderByRelevanceInput = {
    fields: dokterOrderByRelevanceFieldEnum | dokterOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type dokterCountOrderByAggregateInput = {
    kd_dokter?: SortOrder
    nm_dokter?: SortOrder
    jk?: SortOrder
    tmp_lahir?: SortOrder
    tgl_lahir?: SortOrder
    gol_drh?: SortOrder
    agama?: SortOrder
    almt_tgl?: SortOrder
    no_telp?: SortOrder
    email?: SortOrder
    stts_nikah?: SortOrder
    kd_sps?: SortOrder
    alumni?: SortOrder
    no_ijn_praktek?: SortOrder
    status?: SortOrder
  }

  export type dokterMaxOrderByAggregateInput = {
    kd_dokter?: SortOrder
    nm_dokter?: SortOrder
    jk?: SortOrder
    tmp_lahir?: SortOrder
    tgl_lahir?: SortOrder
    gol_drh?: SortOrder
    agama?: SortOrder
    almt_tgl?: SortOrder
    no_telp?: SortOrder
    email?: SortOrder
    stts_nikah?: SortOrder
    kd_sps?: SortOrder
    alumni?: SortOrder
    no_ijn_praktek?: SortOrder
    status?: SortOrder
  }

  export type dokterMinOrderByAggregateInput = {
    kd_dokter?: SortOrder
    nm_dokter?: SortOrder
    jk?: SortOrder
    tmp_lahir?: SortOrder
    tgl_lahir?: SortOrder
    gol_drh?: SortOrder
    agama?: SortOrder
    almt_tgl?: SortOrder
    no_telp?: SortOrder
    email?: SortOrder
    stts_nikah?: SortOrder
    kd_sps?: SortOrder
    alumni?: SortOrder
    no_ijn_praktek?: SortOrder
    status?: SortOrder
  }

  export type EnumJenisKelaminWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisKelamin | EnumJenisKelaminFieldRefInput<$PrismaModel>
    in?: $Enums.JenisKelamin[]
    notIn?: $Enums.JenisKelamin[]
    not?: NestedEnumJenisKelaminWithAggregatesFilter<$PrismaModel> | $Enums.JenisKelamin
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJenisKelaminFilter<$PrismaModel>
    _max?: NestedEnumJenisKelaminFilter<$PrismaModel>
  }

  export type EnumGolonganDarahWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GolonganDarah | EnumGolonganDarahFieldRefInput<$PrismaModel>
    in?: $Enums.GolonganDarah[]
    notIn?: $Enums.GolonganDarah[]
    not?: NestedEnumGolonganDarahWithAggregatesFilter<$PrismaModel> | $Enums.GolonganDarah
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGolonganDarahFilter<$PrismaModel>
    _max?: NestedEnumGolonganDarahFilter<$PrismaModel>
  }

  export type EnumStatusNikahWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNikah | EnumStatusNikahFieldRefInput<$PrismaModel>
    in?: $Enums.StatusNikah[]
    notIn?: $Enums.StatusNikah[]
    not?: NestedEnumStatusNikahWithAggregatesFilter<$PrismaModel> | $Enums.StatusNikah
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusNikahFilter<$PrismaModel>
    _max?: NestedEnumStatusNikahFilter<$PrismaModel>
  }

  export type EnumStatusDokterWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusDokter | EnumStatusDokterFieldRefInput<$PrismaModel>
    in?: $Enums.StatusDokter[]
    notIn?: $Enums.StatusDokter[]
    not?: NestedEnumStatusDokterWithAggregatesFilter<$PrismaModel> | $Enums.StatusDokter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusDokterFilter<$PrismaModel>
    _max?: NestedEnumStatusDokterFilter<$PrismaModel>
  }

  export type EnumStatusKamarFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusKamar | EnumStatusKamarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusKamar[]
    notIn?: $Enums.StatusKamar[]
    not?: NestedEnumStatusKamarFilter<$PrismaModel> | $Enums.StatusKamar
  }

  export type EnumKelasKamarFilter<$PrismaModel = never> = {
    equals?: $Enums.KelasKamar | EnumKelasKamarFieldRefInput<$PrismaModel>
    in?: $Enums.KelasKamar[]
    notIn?: $Enums.KelasKamar[]
    not?: NestedEnumKelasKamarFilter<$PrismaModel> | $Enums.KelasKamar
  }

  export type EnumStatusDataFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusData | EnumStatusDataFieldRefInput<$PrismaModel>
    in?: $Enums.StatusData[]
    notIn?: $Enums.StatusData[]
    not?: NestedEnumStatusDataFilter<$PrismaModel> | $Enums.StatusData
  }

  export type KamarOrderByRelevanceInput = {
    fields: KamarOrderByRelevanceFieldEnum | KamarOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type KamarCountOrderByAggregateInput = {
    kdKamar?: SortOrder
    kdBangsal?: SortOrder
    tarifKamar?: SortOrder
    status?: SortOrder
    kelas?: SortOrder
    statusData?: SortOrder
  }

  export type KamarAvgOrderByAggregateInput = {
    tarifKamar?: SortOrder
  }

  export type KamarMaxOrderByAggregateInput = {
    kdKamar?: SortOrder
    kdBangsal?: SortOrder
    tarifKamar?: SortOrder
    status?: SortOrder
    kelas?: SortOrder
    statusData?: SortOrder
  }

  export type KamarMinOrderByAggregateInput = {
    kdKamar?: SortOrder
    kdBangsal?: SortOrder
    tarifKamar?: SortOrder
    status?: SortOrder
    kelas?: SortOrder
    statusData?: SortOrder
  }

  export type KamarSumOrderByAggregateInput = {
    tarifKamar?: SortOrder
  }

  export type EnumStatusKamarWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusKamar | EnumStatusKamarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusKamar[]
    notIn?: $Enums.StatusKamar[]
    not?: NestedEnumStatusKamarWithAggregatesFilter<$PrismaModel> | $Enums.StatusKamar
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusKamarFilter<$PrismaModel>
    _max?: NestedEnumStatusKamarFilter<$PrismaModel>
  }

  export type EnumKelasKamarWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.KelasKamar | EnumKelasKamarFieldRefInput<$PrismaModel>
    in?: $Enums.KelasKamar[]
    notIn?: $Enums.KelasKamar[]
    not?: NestedEnumKelasKamarWithAggregatesFilter<$PrismaModel> | $Enums.KelasKamar
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumKelasKamarFilter<$PrismaModel>
    _max?: NestedEnumKelasKamarFilter<$PrismaModel>
  }

  export type EnumStatusDataWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusData | EnumStatusDataFieldRefInput<$PrismaModel>
    in?: $Enums.StatusData[]
    notIn?: $Enums.StatusData[]
    not?: NestedEnumStatusDataWithAggregatesFilter<$PrismaModel> | $Enums.StatusData
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusDataFilter<$PrismaModel>
    _max?: NestedEnumStatusDataFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OperasiOrderByRelevanceInput = {
    fields: OperasiOrderByRelevanceFieldEnum | OperasiOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type OperasiNo_rawatTgl_operasiKode_paketCompoundUniqueInput = {
    no_rawat: string
    tgl_operasi: Date | string
    kode_paket: string
  }

  export type OperasiCountOrderByAggregateInput = {
    no_rawat?: SortOrder
    tgl_operasi?: SortOrder
    jenis_anasthesi?: SortOrder
    kategori?: SortOrder
    operator1?: SortOrder
    operator2?: SortOrder
    operator3?: SortOrder
    asisten_operator1?: SortOrder
    asisten_operator2?: SortOrder
    asisten_operator3?: SortOrder
    instrumen?: SortOrder
    dokter_anak?: SortOrder
    perawaat_resusitas?: SortOrder
    dokter_anestesi?: SortOrder
    asisten_anestesi?: SortOrder
    asisten_anestesi2?: SortOrder
    bidan?: SortOrder
    bidan2?: SortOrder
    bidan3?: SortOrder
    perawat_luar?: SortOrder
    omloop?: SortOrder
    omloop2?: SortOrder
    omloop3?: SortOrder
    omloop4?: SortOrder
    omloop5?: SortOrder
    dokter_pjanak?: SortOrder
    dokter_umum?: SortOrder
    kode_paket?: SortOrder
    biayaoperator1?: SortOrder
    biayaoperator2?: SortOrder
    biayaoperator3?: SortOrder
    biayaasisten_operator1?: SortOrder
    biayaasisten_operator2?: SortOrder
    biayaasisten_operator3?: SortOrder
    biayainstrumen?: SortOrder
    biayadokter_anak?: SortOrder
    biayaperawaat_resusitas?: SortOrder
    biayadokter_anestesi?: SortOrder
    biayaasisten_anestesi?: SortOrder
    biayaasisten_anestesi2?: SortOrder
    biayabidan?: SortOrder
    biayabidan2?: SortOrder
    biayabidan3?: SortOrder
    biayaperawat_luar?: SortOrder
    biayaalat?: SortOrder
    biayasewaok?: SortOrder
    akomodasi?: SortOrder
    bagian_rs?: SortOrder
    biaya_omloop?: SortOrder
    biaya_omloop2?: SortOrder
    biaya_omloop3?: SortOrder
    biaya_omloop4?: SortOrder
    biaya_omloop5?: SortOrder
    biayasarpras?: SortOrder
    biaya_dokter_pjanak?: SortOrder
    biaya_dokter_umum?: SortOrder
    status?: SortOrder
  }

  export type OperasiAvgOrderByAggregateInput = {
    biayaoperator1?: SortOrder
    biayaoperator2?: SortOrder
    biayaoperator3?: SortOrder
    biayaasisten_operator1?: SortOrder
    biayaasisten_operator2?: SortOrder
    biayaasisten_operator3?: SortOrder
    biayainstrumen?: SortOrder
    biayadokter_anak?: SortOrder
    biayaperawaat_resusitas?: SortOrder
    biayadokter_anestesi?: SortOrder
    biayaasisten_anestesi?: SortOrder
    biayaasisten_anestesi2?: SortOrder
    biayabidan?: SortOrder
    biayabidan2?: SortOrder
    biayabidan3?: SortOrder
    biayaperawat_luar?: SortOrder
    biayaalat?: SortOrder
    biayasewaok?: SortOrder
    akomodasi?: SortOrder
    bagian_rs?: SortOrder
    biaya_omloop?: SortOrder
    biaya_omloop2?: SortOrder
    biaya_omloop3?: SortOrder
    biaya_omloop4?: SortOrder
    biaya_omloop5?: SortOrder
    biayasarpras?: SortOrder
    biaya_dokter_pjanak?: SortOrder
    biaya_dokter_umum?: SortOrder
  }

  export type OperasiMaxOrderByAggregateInput = {
    no_rawat?: SortOrder
    tgl_operasi?: SortOrder
    jenis_anasthesi?: SortOrder
    kategori?: SortOrder
    operator1?: SortOrder
    operator2?: SortOrder
    operator3?: SortOrder
    asisten_operator1?: SortOrder
    asisten_operator2?: SortOrder
    asisten_operator3?: SortOrder
    instrumen?: SortOrder
    dokter_anak?: SortOrder
    perawaat_resusitas?: SortOrder
    dokter_anestesi?: SortOrder
    asisten_anestesi?: SortOrder
    asisten_anestesi2?: SortOrder
    bidan?: SortOrder
    bidan2?: SortOrder
    bidan3?: SortOrder
    perawat_luar?: SortOrder
    omloop?: SortOrder
    omloop2?: SortOrder
    omloop3?: SortOrder
    omloop4?: SortOrder
    omloop5?: SortOrder
    dokter_pjanak?: SortOrder
    dokter_umum?: SortOrder
    kode_paket?: SortOrder
    biayaoperator1?: SortOrder
    biayaoperator2?: SortOrder
    biayaoperator3?: SortOrder
    biayaasisten_operator1?: SortOrder
    biayaasisten_operator2?: SortOrder
    biayaasisten_operator3?: SortOrder
    biayainstrumen?: SortOrder
    biayadokter_anak?: SortOrder
    biayaperawaat_resusitas?: SortOrder
    biayadokter_anestesi?: SortOrder
    biayaasisten_anestesi?: SortOrder
    biayaasisten_anestesi2?: SortOrder
    biayabidan?: SortOrder
    biayabidan2?: SortOrder
    biayabidan3?: SortOrder
    biayaperawat_luar?: SortOrder
    biayaalat?: SortOrder
    biayasewaok?: SortOrder
    akomodasi?: SortOrder
    bagian_rs?: SortOrder
    biaya_omloop?: SortOrder
    biaya_omloop2?: SortOrder
    biaya_omloop3?: SortOrder
    biaya_omloop4?: SortOrder
    biaya_omloop5?: SortOrder
    biayasarpras?: SortOrder
    biaya_dokter_pjanak?: SortOrder
    biaya_dokter_umum?: SortOrder
    status?: SortOrder
  }

  export type OperasiMinOrderByAggregateInput = {
    no_rawat?: SortOrder
    tgl_operasi?: SortOrder
    jenis_anasthesi?: SortOrder
    kategori?: SortOrder
    operator1?: SortOrder
    operator2?: SortOrder
    operator3?: SortOrder
    asisten_operator1?: SortOrder
    asisten_operator2?: SortOrder
    asisten_operator3?: SortOrder
    instrumen?: SortOrder
    dokter_anak?: SortOrder
    perawaat_resusitas?: SortOrder
    dokter_anestesi?: SortOrder
    asisten_anestesi?: SortOrder
    asisten_anestesi2?: SortOrder
    bidan?: SortOrder
    bidan2?: SortOrder
    bidan3?: SortOrder
    perawat_luar?: SortOrder
    omloop?: SortOrder
    omloop2?: SortOrder
    omloop3?: SortOrder
    omloop4?: SortOrder
    omloop5?: SortOrder
    dokter_pjanak?: SortOrder
    dokter_umum?: SortOrder
    kode_paket?: SortOrder
    biayaoperator1?: SortOrder
    biayaoperator2?: SortOrder
    biayaoperator3?: SortOrder
    biayaasisten_operator1?: SortOrder
    biayaasisten_operator2?: SortOrder
    biayaasisten_operator3?: SortOrder
    biayainstrumen?: SortOrder
    biayadokter_anak?: SortOrder
    biayaperawaat_resusitas?: SortOrder
    biayadokter_anestesi?: SortOrder
    biayaasisten_anestesi?: SortOrder
    biayaasisten_anestesi2?: SortOrder
    biayabidan?: SortOrder
    biayabidan2?: SortOrder
    biayabidan3?: SortOrder
    biayaperawat_luar?: SortOrder
    biayaalat?: SortOrder
    biayasewaok?: SortOrder
    akomodasi?: SortOrder
    bagian_rs?: SortOrder
    biaya_omloop?: SortOrder
    biaya_omloop2?: SortOrder
    biaya_omloop3?: SortOrder
    biaya_omloop4?: SortOrder
    biaya_omloop5?: SortOrder
    biayasarpras?: SortOrder
    biaya_dokter_pjanak?: SortOrder
    biaya_dokter_umum?: SortOrder
    status?: SortOrder
  }

  export type OperasiSumOrderByAggregateInput = {
    biayaoperator1?: SortOrder
    biayaoperator2?: SortOrder
    biayaoperator3?: SortOrder
    biayaasisten_operator1?: SortOrder
    biayaasisten_operator2?: SortOrder
    biayaasisten_operator3?: SortOrder
    biayainstrumen?: SortOrder
    biayadokter_anak?: SortOrder
    biayaperawaat_resusitas?: SortOrder
    biayadokter_anestesi?: SortOrder
    biayaasisten_anestesi?: SortOrder
    biayaasisten_anestesi2?: SortOrder
    biayabidan?: SortOrder
    biayabidan2?: SortOrder
    biayabidan3?: SortOrder
    biayaperawat_luar?: SortOrder
    biayaalat?: SortOrder
    biayasewaok?: SortOrder
    akomodasi?: SortOrder
    bagian_rs?: SortOrder
    biaya_omloop?: SortOrder
    biaya_omloop2?: SortOrder
    biaya_omloop3?: SortOrder
    biaya_omloop4?: SortOrder
    biaya_omloop5?: SortOrder
    biayasarpras?: SortOrder
    biaya_dokter_pjanak?: SortOrder
    biaya_dokter_umum?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type OpnameOrderByRelevanceInput = {
    fields: OpnameOrderByRelevanceFieldEnum | OpnameOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type OpnameKode_brngTanggalKd_bangsalNo_batchNo_fakturCompoundUniqueInput = {
    kode_brng: string
    tanggal: Date | string
    kd_bangsal: string
    no_batch: string
    no_faktur: string
  }

  export type OpnameCountOrderByAggregateInput = {
    kode_brng?: SortOrder
    h_beli?: SortOrder
    tanggal?: SortOrder
    stok?: SortOrder
    real?: SortOrder
    selisih?: SortOrder
    nomihilang?: SortOrder
    lebih?: SortOrder
    nomilebih?: SortOrder
    keterangan?: SortOrder
    kd_bangsal?: SortOrder
    no_batch?: SortOrder
    no_faktur?: SortOrder
  }

  export type OpnameAvgOrderByAggregateInput = {
    h_beli?: SortOrder
    stok?: SortOrder
    real?: SortOrder
    selisih?: SortOrder
    nomihilang?: SortOrder
    lebih?: SortOrder
    nomilebih?: SortOrder
  }

  export type OpnameMaxOrderByAggregateInput = {
    kode_brng?: SortOrder
    h_beli?: SortOrder
    tanggal?: SortOrder
    stok?: SortOrder
    real?: SortOrder
    selisih?: SortOrder
    nomihilang?: SortOrder
    lebih?: SortOrder
    nomilebih?: SortOrder
    keterangan?: SortOrder
    kd_bangsal?: SortOrder
    no_batch?: SortOrder
    no_faktur?: SortOrder
  }

  export type OpnameMinOrderByAggregateInput = {
    kode_brng?: SortOrder
    h_beli?: SortOrder
    tanggal?: SortOrder
    stok?: SortOrder
    real?: SortOrder
    selisih?: SortOrder
    nomihilang?: SortOrder
    lebih?: SortOrder
    nomilebih?: SortOrder
    keterangan?: SortOrder
    kd_bangsal?: SortOrder
    no_batch?: SortOrder
    no_faktur?: SortOrder
  }

  export type OpnameSumOrderByAggregateInput = {
    h_beli?: SortOrder
    stok?: SortOrder
    real?: SortOrder
    selisih?: SortOrder
    nomihilang?: SortOrder
    lebih?: SortOrder
    nomilebih?: SortOrder
  }

  export type EnumStatusPeriksaLabNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPeriksaLab | EnumStatusPeriksaLabFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusPeriksaLab[] | null
    notIn?: $Enums.StatusPeriksaLab[] | null
    not?: NestedEnumStatusPeriksaLabNullableFilter<$PrismaModel> | $Enums.StatusPeriksaLab | null
  }

  export type EnumKategoriPeriksaLabNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.KategoriPeriksaLab | EnumKategoriPeriksaLabFieldRefInput<$PrismaModel> | null
    in?: $Enums.KategoriPeriksaLab[] | null
    notIn?: $Enums.KategoriPeriksaLab[] | null
    not?: NestedEnumKategoriPeriksaLabNullableFilter<$PrismaModel> | $Enums.KategoriPeriksaLab | null
  }

  export type PeriksaLabOrderByRelevanceInput = {
    fields: PeriksaLabOrderByRelevanceFieldEnum | PeriksaLabOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type PeriksaLabNo_rawatKd_jenis_prwTgl_periksaJamCompoundUniqueInput = {
    no_rawat: string
    kd_jenis_prw: string
    tgl_periksa: Date | string
    jam: Date | string
  }

  export type PeriksaLabCountOrderByAggregateInput = {
    no_rawat?: SortOrder
    nip?: SortOrder
    kd_jenis_prw?: SortOrder
    tgl_periksa?: SortOrder
    jam?: SortOrder
    dokter_perujuk?: SortOrder
    bagian_rs?: SortOrder
    bhp?: SortOrder
    tarif_perujuk?: SortOrder
    tarif_tindakan_dokter?: SortOrder
    tarif_tindakan_petugas?: SortOrder
    kso?: SortOrder
    menejemen?: SortOrder
    biaya?: SortOrder
    kd_dokter?: SortOrder
    status?: SortOrder
    kategori?: SortOrder
  }

  export type PeriksaLabAvgOrderByAggregateInput = {
    bagian_rs?: SortOrder
    bhp?: SortOrder
    tarif_perujuk?: SortOrder
    tarif_tindakan_dokter?: SortOrder
    tarif_tindakan_petugas?: SortOrder
    kso?: SortOrder
    menejemen?: SortOrder
    biaya?: SortOrder
  }

  export type PeriksaLabMaxOrderByAggregateInput = {
    no_rawat?: SortOrder
    nip?: SortOrder
    kd_jenis_prw?: SortOrder
    tgl_periksa?: SortOrder
    jam?: SortOrder
    dokter_perujuk?: SortOrder
    bagian_rs?: SortOrder
    bhp?: SortOrder
    tarif_perujuk?: SortOrder
    tarif_tindakan_dokter?: SortOrder
    tarif_tindakan_petugas?: SortOrder
    kso?: SortOrder
    menejemen?: SortOrder
    biaya?: SortOrder
    kd_dokter?: SortOrder
    status?: SortOrder
    kategori?: SortOrder
  }

  export type PeriksaLabMinOrderByAggregateInput = {
    no_rawat?: SortOrder
    nip?: SortOrder
    kd_jenis_prw?: SortOrder
    tgl_periksa?: SortOrder
    jam?: SortOrder
    dokter_perujuk?: SortOrder
    bagian_rs?: SortOrder
    bhp?: SortOrder
    tarif_perujuk?: SortOrder
    tarif_tindakan_dokter?: SortOrder
    tarif_tindakan_petugas?: SortOrder
    kso?: SortOrder
    menejemen?: SortOrder
    biaya?: SortOrder
    kd_dokter?: SortOrder
    status?: SortOrder
    kategori?: SortOrder
  }

  export type PeriksaLabSumOrderByAggregateInput = {
    bagian_rs?: SortOrder
    bhp?: SortOrder
    tarif_perujuk?: SortOrder
    tarif_tindakan_dokter?: SortOrder
    tarif_tindakan_petugas?: SortOrder
    kso?: SortOrder
    menejemen?: SortOrder
    biaya?: SortOrder
  }

  export type EnumStatusPeriksaLabNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPeriksaLab | EnumStatusPeriksaLabFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusPeriksaLab[] | null
    notIn?: $Enums.StatusPeriksaLab[] | null
    not?: NestedEnumStatusPeriksaLabNullableWithAggregatesFilter<$PrismaModel> | $Enums.StatusPeriksaLab | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumStatusPeriksaLabNullableFilter<$PrismaModel>
    _max?: NestedEnumStatusPeriksaLabNullableFilter<$PrismaModel>
  }

  export type EnumKategoriPeriksaLabNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.KategoriPeriksaLab | EnumKategoriPeriksaLabFieldRefInput<$PrismaModel> | null
    in?: $Enums.KategoriPeriksaLab[] | null
    notIn?: $Enums.KategoriPeriksaLab[] | null
    not?: NestedEnumKategoriPeriksaLabNullableWithAggregatesFilter<$PrismaModel> | $Enums.KategoriPeriksaLab | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumKategoriPeriksaLabNullableFilter<$PrismaModel>
    _max?: NestedEnumKategoriPeriksaLabNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumGolDarahNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.GolDarah | EnumGolDarahFieldRefInput<$PrismaModel> | null
    in?: $Enums.GolDarah[] | null
    notIn?: $Enums.GolDarah[] | null
    not?: NestedEnumGolDarahNullableFilter<$PrismaModel> | $Enums.GolDarah | null
  }

  export type EnumStatusNikahNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNikah | EnumStatusNikahFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusNikah[] | null
    notIn?: $Enums.StatusNikah[] | null
    not?: NestedEnumStatusNikahNullableFilter<$PrismaModel> | $Enums.StatusNikah | null
  }

  export type EnumStatusPetugasNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPetugas | EnumStatusPetugasFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusPetugas[] | null
    notIn?: $Enums.StatusPetugas[] | null
    not?: NestedEnumStatusPetugasNullableFilter<$PrismaModel> | $Enums.StatusPetugas | null
  }

  export type PetugasOrderByRelevanceInput = {
    fields: PetugasOrderByRelevanceFieldEnum | PetugasOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type PetugasCountOrderByAggregateInput = {
    nip?: SortOrder
    nama?: SortOrder
    jk?: SortOrder
    tmpLahir?: SortOrder
    tglLahir?: SortOrder
    golDarah?: SortOrder
    agama?: SortOrder
    sttsNikah?: SortOrder
    alamat?: SortOrder
    kdJbtn?: SortOrder
    noTelp?: SortOrder
    email?: SortOrder
    status?: SortOrder
  }

  export type PetugasMaxOrderByAggregateInput = {
    nip?: SortOrder
    nama?: SortOrder
    jk?: SortOrder
    tmpLahir?: SortOrder
    tglLahir?: SortOrder
    golDarah?: SortOrder
    agama?: SortOrder
    sttsNikah?: SortOrder
    alamat?: SortOrder
    kdJbtn?: SortOrder
    noTelp?: SortOrder
    email?: SortOrder
    status?: SortOrder
  }

  export type PetugasMinOrderByAggregateInput = {
    nip?: SortOrder
    nama?: SortOrder
    jk?: SortOrder
    tmpLahir?: SortOrder
    tglLahir?: SortOrder
    golDarah?: SortOrder
    agama?: SortOrder
    sttsNikah?: SortOrder
    alamat?: SortOrder
    kdJbtn?: SortOrder
    noTelp?: SortOrder
    email?: SortOrder
    status?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumGolDarahNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GolDarah | EnumGolDarahFieldRefInput<$PrismaModel> | null
    in?: $Enums.GolDarah[] | null
    notIn?: $Enums.GolDarah[] | null
    not?: NestedEnumGolDarahNullableWithAggregatesFilter<$PrismaModel> | $Enums.GolDarah | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumGolDarahNullableFilter<$PrismaModel>
    _max?: NestedEnumGolDarahNullableFilter<$PrismaModel>
  }

  export type EnumStatusNikahNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNikah | EnumStatusNikahFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusNikah[] | null
    notIn?: $Enums.StatusNikah[] | null
    not?: NestedEnumStatusNikahNullableWithAggregatesFilter<$PrismaModel> | $Enums.StatusNikah | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumStatusNikahNullableFilter<$PrismaModel>
    _max?: NestedEnumStatusNikahNullableFilter<$PrismaModel>
  }

  export type EnumStatusPetugasNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPetugas | EnumStatusPetugasFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusPetugas[] | null
    notIn?: $Enums.StatusPetugas[] | null
    not?: NestedEnumStatusPetugasNullableWithAggregatesFilter<$PrismaModel> | $Enums.StatusPetugas | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumStatusPetugasNullableFilter<$PrismaModel>
    _max?: NestedEnumStatusPetugasNullableFilter<$PrismaModel>
  }

  export type EnumPoliklinikStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PoliklinikStatus | EnumPoliklinikStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PoliklinikStatus[]
    notIn?: $Enums.PoliklinikStatus[]
    not?: NestedEnumPoliklinikStatusFilter<$PrismaModel> | $Enums.PoliklinikStatus
  }

  export type PoliklinikOrderByRelevanceInput = {
    fields: PoliklinikOrderByRelevanceFieldEnum | PoliklinikOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type PoliklinikCountOrderByAggregateInput = {
    kd_poli?: SortOrder
    nm_poli?: SortOrder
    registrasi?: SortOrder
    registrasilama?: SortOrder
    status?: SortOrder
  }

  export type PoliklinikAvgOrderByAggregateInput = {
    registrasi?: SortOrder
    registrasilama?: SortOrder
  }

  export type PoliklinikMaxOrderByAggregateInput = {
    kd_poli?: SortOrder
    nm_poli?: SortOrder
    registrasi?: SortOrder
    registrasilama?: SortOrder
    status?: SortOrder
  }

  export type PoliklinikMinOrderByAggregateInput = {
    kd_poli?: SortOrder
    nm_poli?: SortOrder
    registrasi?: SortOrder
    registrasilama?: SortOrder
    status?: SortOrder
  }

  export type PoliklinikSumOrderByAggregateInput = {
    registrasi?: SortOrder
    registrasilama?: SortOrder
  }

  export type EnumPoliklinikStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PoliklinikStatus | EnumPoliklinikStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PoliklinikStatus[]
    notIn?: $Enums.PoliklinikStatus[]
    not?: NestedEnumPoliklinikStatusWithAggregatesFilter<$PrismaModel> | $Enums.PoliklinikStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPoliklinikStatusFilter<$PrismaModel>
    _max?: NestedEnumPoliklinikStatusFilter<$PrismaModel>
  }

  export type EnumStatusRegPeriksaFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusRegPeriksa | EnumStatusRegPeriksaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusRegPeriksa[]
    notIn?: $Enums.StatusRegPeriksa[]
    not?: NestedEnumStatusRegPeriksaFilter<$PrismaModel> | $Enums.StatusRegPeriksa
  }

  export type EnumStatusDaftarFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusDaftar | EnumStatusDaftarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusDaftar[]
    notIn?: $Enums.StatusDaftar[]
    not?: NestedEnumStatusDaftarFilter<$PrismaModel> | $Enums.StatusDaftar
  }

  export type EnumStatusLanjutFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusLanjut | EnumStatusLanjutFieldRefInput<$PrismaModel>
    in?: $Enums.StatusLanjut[]
    notIn?: $Enums.StatusLanjut[]
    not?: NestedEnumStatusLanjutFilter<$PrismaModel> | $Enums.StatusLanjut
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumStatusUmurFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusUmur | EnumStatusUmurFieldRefInput<$PrismaModel>
    in?: $Enums.StatusUmur[]
    notIn?: $Enums.StatusUmur[]
    not?: NestedEnumStatusUmurFilter<$PrismaModel> | $Enums.StatusUmur
  }

  export type EnumStatusBayarFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBayar | EnumStatusBayarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBayar[]
    notIn?: $Enums.StatusBayar[]
    not?: NestedEnumStatusBayarFilter<$PrismaModel> | $Enums.StatusBayar
  }

  export type EnumStatusPoliFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPoli | EnumStatusPoliFieldRefInput<$PrismaModel>
    in?: $Enums.StatusPoli[]
    notIn?: $Enums.StatusPoli[]
    not?: NestedEnumStatusPoliFilter<$PrismaModel> | $Enums.StatusPoli
  }

  export type DetailNotaJalanListRelationFilter = {
    every?: DetailNotaJalanWhereInput
    some?: DetailNotaJalanWhereInput
    none?: DetailNotaJalanWhereInput
  }

  export type DetailNotaInapListRelationFilter = {
    every?: DetailNotaInapWhereInput
    some?: DetailNotaInapWhereInput
    none?: DetailNotaInapWhereInput
  }

  export type DetailNotaJalanOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DetailNotaInapOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RegPeriksaOrderByRelevanceInput = {
    fields: RegPeriksaOrderByRelevanceFieldEnum | RegPeriksaOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type RegPeriksaCountOrderByAggregateInput = {
    no_reg?: SortOrder
    no_rawat?: SortOrder
    tgl_registrasi?: SortOrder
    jam_reg?: SortOrder
    kd_dokter?: SortOrder
    no_rkm_medis?: SortOrder
    kd_poli?: SortOrder
    p_jawab?: SortOrder
    almt_pj?: SortOrder
    hubunganpj?: SortOrder
    biaya_reg?: SortOrder
    stts?: SortOrder
    stts_daftar?: SortOrder
    status_lanjut?: SortOrder
    kd_pj?: SortOrder
    umurdaftar?: SortOrder
    sttsumur?: SortOrder
    status_bayar?: SortOrder
    status_poli?: SortOrder
  }

  export type RegPeriksaAvgOrderByAggregateInput = {
    biaya_reg?: SortOrder
    umurdaftar?: SortOrder
  }

  export type RegPeriksaMaxOrderByAggregateInput = {
    no_reg?: SortOrder
    no_rawat?: SortOrder
    tgl_registrasi?: SortOrder
    jam_reg?: SortOrder
    kd_dokter?: SortOrder
    no_rkm_medis?: SortOrder
    kd_poli?: SortOrder
    p_jawab?: SortOrder
    almt_pj?: SortOrder
    hubunganpj?: SortOrder
    biaya_reg?: SortOrder
    stts?: SortOrder
    stts_daftar?: SortOrder
    status_lanjut?: SortOrder
    kd_pj?: SortOrder
    umurdaftar?: SortOrder
    sttsumur?: SortOrder
    status_bayar?: SortOrder
    status_poli?: SortOrder
  }

  export type RegPeriksaMinOrderByAggregateInput = {
    no_reg?: SortOrder
    no_rawat?: SortOrder
    tgl_registrasi?: SortOrder
    jam_reg?: SortOrder
    kd_dokter?: SortOrder
    no_rkm_medis?: SortOrder
    kd_poli?: SortOrder
    p_jawab?: SortOrder
    almt_pj?: SortOrder
    hubunganpj?: SortOrder
    biaya_reg?: SortOrder
    stts?: SortOrder
    stts_daftar?: SortOrder
    status_lanjut?: SortOrder
    kd_pj?: SortOrder
    umurdaftar?: SortOrder
    sttsumur?: SortOrder
    status_bayar?: SortOrder
    status_poli?: SortOrder
  }

  export type RegPeriksaSumOrderByAggregateInput = {
    biaya_reg?: SortOrder
    umurdaftar?: SortOrder
  }

  export type EnumStatusRegPeriksaWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusRegPeriksa | EnumStatusRegPeriksaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusRegPeriksa[]
    notIn?: $Enums.StatusRegPeriksa[]
    not?: NestedEnumStatusRegPeriksaWithAggregatesFilter<$PrismaModel> | $Enums.StatusRegPeriksa
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusRegPeriksaFilter<$PrismaModel>
    _max?: NestedEnumStatusRegPeriksaFilter<$PrismaModel>
  }

  export type EnumStatusDaftarWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusDaftar | EnumStatusDaftarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusDaftar[]
    notIn?: $Enums.StatusDaftar[]
    not?: NestedEnumStatusDaftarWithAggregatesFilter<$PrismaModel> | $Enums.StatusDaftar
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusDaftarFilter<$PrismaModel>
    _max?: NestedEnumStatusDaftarFilter<$PrismaModel>
  }

  export type EnumStatusLanjutWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusLanjut | EnumStatusLanjutFieldRefInput<$PrismaModel>
    in?: $Enums.StatusLanjut[]
    notIn?: $Enums.StatusLanjut[]
    not?: NestedEnumStatusLanjutWithAggregatesFilter<$PrismaModel> | $Enums.StatusLanjut
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusLanjutFilter<$PrismaModel>
    _max?: NestedEnumStatusLanjutFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumStatusUmurWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusUmur | EnumStatusUmurFieldRefInput<$PrismaModel>
    in?: $Enums.StatusUmur[]
    notIn?: $Enums.StatusUmur[]
    not?: NestedEnumStatusUmurWithAggregatesFilter<$PrismaModel> | $Enums.StatusUmur
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusUmurFilter<$PrismaModel>
    _max?: NestedEnumStatusUmurFilter<$PrismaModel>
  }

  export type EnumStatusBayarWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBayar | EnumStatusBayarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBayar[]
    notIn?: $Enums.StatusBayar[]
    not?: NestedEnumStatusBayarWithAggregatesFilter<$PrismaModel> | $Enums.StatusBayar
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusBayarFilter<$PrismaModel>
    _max?: NestedEnumStatusBayarFilter<$PrismaModel>
  }

  export type EnumStatusPoliWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPoli | EnumStatusPoliFieldRefInput<$PrismaModel>
    in?: $Enums.StatusPoli[]
    notIn?: $Enums.StatusPoli[]
    not?: NestedEnumStatusPoliWithAggregatesFilter<$PrismaModel> | $Enums.StatusPoli
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusPoliFilter<$PrismaModel>
    _max?: NestedEnumStatusPoliFilter<$PrismaModel>
  }

  export type EnumStatusResepObatFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusResepObat | EnumStatusResepObatFieldRefInput<$PrismaModel>
    in?: $Enums.StatusResepObat[]
    notIn?: $Enums.StatusResepObat[]
    not?: NestedEnumStatusResepObatFilter<$PrismaModel> | $Enums.StatusResepObat
  }

  export type ResepObatOrderByRelevanceInput = {
    fields: ResepObatOrderByRelevanceFieldEnum | ResepObatOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ResepObatCountOrderByAggregateInput = {
    no_resep?: SortOrder
    tgl_perawatan?: SortOrder
    jam?: SortOrder
    no_rawat?: SortOrder
    kd_dokter?: SortOrder
    tgl_peresepan?: SortOrder
    jam_peresepan?: SortOrder
    status?: SortOrder
    tgl_penyerahan?: SortOrder
    jam_penyerahan?: SortOrder
  }

  export type ResepObatMaxOrderByAggregateInput = {
    no_resep?: SortOrder
    tgl_perawatan?: SortOrder
    jam?: SortOrder
    no_rawat?: SortOrder
    kd_dokter?: SortOrder
    tgl_peresepan?: SortOrder
    jam_peresepan?: SortOrder
    status?: SortOrder
    tgl_penyerahan?: SortOrder
    jam_penyerahan?: SortOrder
  }

  export type ResepObatMinOrderByAggregateInput = {
    no_resep?: SortOrder
    tgl_perawatan?: SortOrder
    jam?: SortOrder
    no_rawat?: SortOrder
    kd_dokter?: SortOrder
    tgl_peresepan?: SortOrder
    jam_peresepan?: SortOrder
    status?: SortOrder
    tgl_penyerahan?: SortOrder
    jam_penyerahan?: SortOrder
  }

  export type EnumStatusResepObatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusResepObat | EnumStatusResepObatFieldRefInput<$PrismaModel>
    in?: $Enums.StatusResepObat[]
    notIn?: $Enums.StatusResepObat[]
    not?: NestedEnumStatusResepObatWithAggregatesFilter<$PrismaModel> | $Enums.StatusResepObat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusResepObatFilter<$PrismaModel>
    _max?: NestedEnumStatusResepObatFilter<$PrismaModel>
  }

  export type RuangOkOrderByRelevanceInput = {
    fields: RuangOkOrderByRelevanceFieldEnum | RuangOkOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type RuangOkCountOrderByAggregateInput = {
    kd_ruang_ok?: SortOrder
    nm_ruang_ok?: SortOrder
  }

  export type RuangOkMaxOrderByAggregateInput = {
    kd_ruang_ok?: SortOrder
    nm_ruang_ok?: SortOrder
  }

  export type RuangOkMinOrderByAggregateInput = {
    kd_ruang_ok?: SortOrder
    nm_ruang_ok?: SortOrder
  }

  export type EnumTelaahStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.TelaahStatus | EnumTelaahStatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.TelaahStatus[] | null
    notIn?: $Enums.TelaahStatus[] | null
    not?: NestedEnumTelaahStatusNullableFilter<$PrismaModel> | $Enums.TelaahStatus | null
  }

  export type TelaahFarmasiOrderByRelevanceInput = {
    fields: TelaahFarmasiOrderByRelevanceFieldEnum | TelaahFarmasiOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type TelaahFarmasiCountOrderByAggregateInput = {
    no_resep?: SortOrder
    resep_identifikasi_pasien?: SortOrder
    resep_ket_identifikasi_pasien?: SortOrder
    resep_tepat_obat?: SortOrder
    resep_ket_tepat_obat?: SortOrder
    resep_tepat_dosis?: SortOrder
    resep_ket_tepat_dosis?: SortOrder
    resep_tepat_cara_pemberian?: SortOrder
    resep_ket_tepat_cara_pemberian?: SortOrder
    resep_tepat_waktu_pemberian?: SortOrder
    resep_ket_tepat_waktu_pemberian?: SortOrder
    resep_ada_tidak_duplikasi_obat?: SortOrder
    resep_ket_ada_tidak_duplikasi_obat?: SortOrder
    resep_interaksi_obat?: SortOrder
    resep_ket_interaksi_obat?: SortOrder
    resep_kontra_indikasi_obat?: SortOrder
    resep_ket_kontra_indikasi_obat?: SortOrder
    obat_tepat_pasien?: SortOrder
    obat_tepat_obat?: SortOrder
    obat_tepat_dosis?: SortOrder
    obat_tepat_cara_pemberian?: SortOrder
    obat_tepat_waktu_pemberian?: SortOrder
    nip?: SortOrder
  }

  export type TelaahFarmasiMaxOrderByAggregateInput = {
    no_resep?: SortOrder
    resep_identifikasi_pasien?: SortOrder
    resep_ket_identifikasi_pasien?: SortOrder
    resep_tepat_obat?: SortOrder
    resep_ket_tepat_obat?: SortOrder
    resep_tepat_dosis?: SortOrder
    resep_ket_tepat_dosis?: SortOrder
    resep_tepat_cara_pemberian?: SortOrder
    resep_ket_tepat_cara_pemberian?: SortOrder
    resep_tepat_waktu_pemberian?: SortOrder
    resep_ket_tepat_waktu_pemberian?: SortOrder
    resep_ada_tidak_duplikasi_obat?: SortOrder
    resep_ket_ada_tidak_duplikasi_obat?: SortOrder
    resep_interaksi_obat?: SortOrder
    resep_ket_interaksi_obat?: SortOrder
    resep_kontra_indikasi_obat?: SortOrder
    resep_ket_kontra_indikasi_obat?: SortOrder
    obat_tepat_pasien?: SortOrder
    obat_tepat_obat?: SortOrder
    obat_tepat_dosis?: SortOrder
    obat_tepat_cara_pemberian?: SortOrder
    obat_tepat_waktu_pemberian?: SortOrder
    nip?: SortOrder
  }

  export type TelaahFarmasiMinOrderByAggregateInput = {
    no_resep?: SortOrder
    resep_identifikasi_pasien?: SortOrder
    resep_ket_identifikasi_pasien?: SortOrder
    resep_tepat_obat?: SortOrder
    resep_ket_tepat_obat?: SortOrder
    resep_tepat_dosis?: SortOrder
    resep_ket_tepat_dosis?: SortOrder
    resep_tepat_cara_pemberian?: SortOrder
    resep_ket_tepat_cara_pemberian?: SortOrder
    resep_tepat_waktu_pemberian?: SortOrder
    resep_ket_tepat_waktu_pemberian?: SortOrder
    resep_ada_tidak_duplikasi_obat?: SortOrder
    resep_ket_ada_tidak_duplikasi_obat?: SortOrder
    resep_interaksi_obat?: SortOrder
    resep_ket_interaksi_obat?: SortOrder
    resep_kontra_indikasi_obat?: SortOrder
    resep_ket_kontra_indikasi_obat?: SortOrder
    obat_tepat_pasien?: SortOrder
    obat_tepat_obat?: SortOrder
    obat_tepat_dosis?: SortOrder
    obat_tepat_cara_pemberian?: SortOrder
    obat_tepat_waktu_pemberian?: SortOrder
    nip?: SortOrder
  }

  export type EnumTelaahStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TelaahStatus | EnumTelaahStatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.TelaahStatus[] | null
    notIn?: $Enums.TelaahStatus[] | null
    not?: NestedEnumTelaahStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.TelaahStatus | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumTelaahStatusNullableFilter<$PrismaModel>
    _max?: NestedEnumTelaahStatusNullableFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type EnumStatusBookingOperasiFieldUpdateOperationsInput = {
    set?: $Enums.StatusBookingOperasi
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumStatusBarangFieldUpdateOperationsInput = {
    set?: $Enums.StatusBarang
  }

  export type EnumCaraMasukFieldUpdateOperationsInput = {
    set?: $Enums.CaraMasuk
  }

  export type EnumAlatTransportasiFieldUpdateOperationsInput = {
    set?: $Enums.AlatTransportasi
  }

  export type EnumAlasanKedatanganFieldUpdateOperationsInput = {
    set?: $Enums.AlasanKedatangan
  }

  export type RegPeriksaCreateNestedOneWithoutDetailNotaInapInput = {
    create?: XOR<RegPeriksaCreateWithoutDetailNotaInapInput, RegPeriksaUncheckedCreateWithoutDetailNotaInapInput>
    connectOrCreate?: RegPeriksaCreateOrConnectWithoutDetailNotaInapInput
    connect?: RegPeriksaWhereUniqueInput
  }

  export type RegPeriksaUpdateOneRequiredWithoutDetailNotaInapNestedInput = {
    create?: XOR<RegPeriksaCreateWithoutDetailNotaInapInput, RegPeriksaUncheckedCreateWithoutDetailNotaInapInput>
    connectOrCreate?: RegPeriksaCreateOrConnectWithoutDetailNotaInapInput
    upsert?: RegPeriksaUpsertWithoutDetailNotaInapInput
    connect?: RegPeriksaWhereUniqueInput
    update?: XOR<XOR<RegPeriksaUpdateToOneWithWhereWithoutDetailNotaInapInput, RegPeriksaUpdateWithoutDetailNotaInapInput>, RegPeriksaUncheckedUpdateWithoutDetailNotaInapInput>
  }

  export type RegPeriksaCreateNestedOneWithoutDetailNotaJalanInput = {
    create?: XOR<RegPeriksaCreateWithoutDetailNotaJalanInput, RegPeriksaUncheckedCreateWithoutDetailNotaJalanInput>
    connectOrCreate?: RegPeriksaCreateOrConnectWithoutDetailNotaJalanInput
    connect?: RegPeriksaWhereUniqueInput
  }

  export type RegPeriksaUpdateOneRequiredWithoutDetailNotaJalanNestedInput = {
    create?: XOR<RegPeriksaCreateWithoutDetailNotaJalanInput, RegPeriksaUncheckedCreateWithoutDetailNotaJalanInput>
    connectOrCreate?: RegPeriksaCreateOrConnectWithoutDetailNotaJalanInput
    upsert?: RegPeriksaUpsertWithoutDetailNotaJalanInput
    connect?: RegPeriksaWhereUniqueInput
    update?: XOR<XOR<RegPeriksaUpdateToOneWithWhereWithoutDetailNotaJalanInput, RegPeriksaUpdateWithoutDetailNotaJalanInput>, RegPeriksaUncheckedUpdateWithoutDetailNotaJalanInput>
  }

  export type EnumJenisKelaminFieldUpdateOperationsInput = {
    set?: $Enums.JenisKelamin
  }

  export type EnumGolonganDarahFieldUpdateOperationsInput = {
    set?: $Enums.GolonganDarah
  }

  export type EnumStatusNikahFieldUpdateOperationsInput = {
    set?: $Enums.StatusNikah
  }

  export type EnumStatusDokterFieldUpdateOperationsInput = {
    set?: $Enums.StatusDokter
  }

  export type EnumStatusKamarFieldUpdateOperationsInput = {
    set?: $Enums.StatusKamar
  }

  export type EnumKelasKamarFieldUpdateOperationsInput = {
    set?: $Enums.KelasKamar
  }

  export type EnumStatusDataFieldUpdateOperationsInput = {
    set?: $Enums.StatusData
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableEnumStatusPeriksaLabFieldUpdateOperationsInput = {
    set?: $Enums.StatusPeriksaLab | null
  }

  export type NullableEnumKategoriPeriksaLabFieldUpdateOperationsInput = {
    set?: $Enums.KategoriPeriksaLab | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableEnumGolDarahFieldUpdateOperationsInput = {
    set?: $Enums.GolDarah | null
  }

  export type NullableEnumStatusNikahFieldUpdateOperationsInput = {
    set?: $Enums.StatusNikah | null
  }

  export type NullableEnumStatusPetugasFieldUpdateOperationsInput = {
    set?: $Enums.StatusPetugas | null
  }

  export type EnumPoliklinikStatusFieldUpdateOperationsInput = {
    set?: $Enums.PoliklinikStatus
  }

  export type DetailNotaJalanCreateNestedManyWithoutRegPeriksaInput = {
    create?: XOR<DetailNotaJalanCreateWithoutRegPeriksaInput, DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput> | DetailNotaJalanCreateWithoutRegPeriksaInput[] | DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput[]
    connectOrCreate?: DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput | DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput[]
    createMany?: DetailNotaJalanCreateManyRegPeriksaInputEnvelope
    connect?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
  }

  export type DetailNotaInapCreateNestedManyWithoutRegPeriksaInput = {
    create?: XOR<DetailNotaInapCreateWithoutRegPeriksaInput, DetailNotaInapUncheckedCreateWithoutRegPeriksaInput> | DetailNotaInapCreateWithoutRegPeriksaInput[] | DetailNotaInapUncheckedCreateWithoutRegPeriksaInput[]
    connectOrCreate?: DetailNotaInapCreateOrConnectWithoutRegPeriksaInput | DetailNotaInapCreateOrConnectWithoutRegPeriksaInput[]
    createMany?: DetailNotaInapCreateManyRegPeriksaInputEnvelope
    connect?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
  }

  export type DetailNotaJalanUncheckedCreateNestedManyWithoutRegPeriksaInput = {
    create?: XOR<DetailNotaJalanCreateWithoutRegPeriksaInput, DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput> | DetailNotaJalanCreateWithoutRegPeriksaInput[] | DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput[]
    connectOrCreate?: DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput | DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput[]
    createMany?: DetailNotaJalanCreateManyRegPeriksaInputEnvelope
    connect?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
  }

  export type DetailNotaInapUncheckedCreateNestedManyWithoutRegPeriksaInput = {
    create?: XOR<DetailNotaInapCreateWithoutRegPeriksaInput, DetailNotaInapUncheckedCreateWithoutRegPeriksaInput> | DetailNotaInapCreateWithoutRegPeriksaInput[] | DetailNotaInapUncheckedCreateWithoutRegPeriksaInput[]
    connectOrCreate?: DetailNotaInapCreateOrConnectWithoutRegPeriksaInput | DetailNotaInapCreateOrConnectWithoutRegPeriksaInput[]
    createMany?: DetailNotaInapCreateManyRegPeriksaInputEnvelope
    connect?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
  }

  export type EnumStatusRegPeriksaFieldUpdateOperationsInput = {
    set?: $Enums.StatusRegPeriksa
  }

  export type EnumStatusDaftarFieldUpdateOperationsInput = {
    set?: $Enums.StatusDaftar
  }

  export type EnumStatusLanjutFieldUpdateOperationsInput = {
    set?: $Enums.StatusLanjut
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumStatusUmurFieldUpdateOperationsInput = {
    set?: $Enums.StatusUmur
  }

  export type EnumStatusBayarFieldUpdateOperationsInput = {
    set?: $Enums.StatusBayar
  }

  export type EnumStatusPoliFieldUpdateOperationsInput = {
    set?: $Enums.StatusPoli
  }

  export type DetailNotaJalanUpdateManyWithoutRegPeriksaNestedInput = {
    create?: XOR<DetailNotaJalanCreateWithoutRegPeriksaInput, DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput> | DetailNotaJalanCreateWithoutRegPeriksaInput[] | DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput[]
    connectOrCreate?: DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput | DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput[]
    upsert?: DetailNotaJalanUpsertWithWhereUniqueWithoutRegPeriksaInput | DetailNotaJalanUpsertWithWhereUniqueWithoutRegPeriksaInput[]
    createMany?: DetailNotaJalanCreateManyRegPeriksaInputEnvelope
    set?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
    disconnect?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
    delete?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
    connect?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
    update?: DetailNotaJalanUpdateWithWhereUniqueWithoutRegPeriksaInput | DetailNotaJalanUpdateWithWhereUniqueWithoutRegPeriksaInput[]
    updateMany?: DetailNotaJalanUpdateManyWithWhereWithoutRegPeriksaInput | DetailNotaJalanUpdateManyWithWhereWithoutRegPeriksaInput[]
    deleteMany?: DetailNotaJalanScalarWhereInput | DetailNotaJalanScalarWhereInput[]
  }

  export type DetailNotaInapUpdateManyWithoutRegPeriksaNestedInput = {
    create?: XOR<DetailNotaInapCreateWithoutRegPeriksaInput, DetailNotaInapUncheckedCreateWithoutRegPeriksaInput> | DetailNotaInapCreateWithoutRegPeriksaInput[] | DetailNotaInapUncheckedCreateWithoutRegPeriksaInput[]
    connectOrCreate?: DetailNotaInapCreateOrConnectWithoutRegPeriksaInput | DetailNotaInapCreateOrConnectWithoutRegPeriksaInput[]
    upsert?: DetailNotaInapUpsertWithWhereUniqueWithoutRegPeriksaInput | DetailNotaInapUpsertWithWhereUniqueWithoutRegPeriksaInput[]
    createMany?: DetailNotaInapCreateManyRegPeriksaInputEnvelope
    set?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
    disconnect?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
    delete?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
    connect?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
    update?: DetailNotaInapUpdateWithWhereUniqueWithoutRegPeriksaInput | DetailNotaInapUpdateWithWhereUniqueWithoutRegPeriksaInput[]
    updateMany?: DetailNotaInapUpdateManyWithWhereWithoutRegPeriksaInput | DetailNotaInapUpdateManyWithWhereWithoutRegPeriksaInput[]
    deleteMany?: DetailNotaInapScalarWhereInput | DetailNotaInapScalarWhereInput[]
  }

  export type DetailNotaJalanUncheckedUpdateManyWithoutRegPeriksaNestedInput = {
    create?: XOR<DetailNotaJalanCreateWithoutRegPeriksaInput, DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput> | DetailNotaJalanCreateWithoutRegPeriksaInput[] | DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput[]
    connectOrCreate?: DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput | DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput[]
    upsert?: DetailNotaJalanUpsertWithWhereUniqueWithoutRegPeriksaInput | DetailNotaJalanUpsertWithWhereUniqueWithoutRegPeriksaInput[]
    createMany?: DetailNotaJalanCreateManyRegPeriksaInputEnvelope
    set?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
    disconnect?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
    delete?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
    connect?: DetailNotaJalanWhereUniqueInput | DetailNotaJalanWhereUniqueInput[]
    update?: DetailNotaJalanUpdateWithWhereUniqueWithoutRegPeriksaInput | DetailNotaJalanUpdateWithWhereUniqueWithoutRegPeriksaInput[]
    updateMany?: DetailNotaJalanUpdateManyWithWhereWithoutRegPeriksaInput | DetailNotaJalanUpdateManyWithWhereWithoutRegPeriksaInput[]
    deleteMany?: DetailNotaJalanScalarWhereInput | DetailNotaJalanScalarWhereInput[]
  }

  export type DetailNotaInapUncheckedUpdateManyWithoutRegPeriksaNestedInput = {
    create?: XOR<DetailNotaInapCreateWithoutRegPeriksaInput, DetailNotaInapUncheckedCreateWithoutRegPeriksaInput> | DetailNotaInapCreateWithoutRegPeriksaInput[] | DetailNotaInapUncheckedCreateWithoutRegPeriksaInput[]
    connectOrCreate?: DetailNotaInapCreateOrConnectWithoutRegPeriksaInput | DetailNotaInapCreateOrConnectWithoutRegPeriksaInput[]
    upsert?: DetailNotaInapUpsertWithWhereUniqueWithoutRegPeriksaInput | DetailNotaInapUpsertWithWhereUniqueWithoutRegPeriksaInput[]
    createMany?: DetailNotaInapCreateManyRegPeriksaInputEnvelope
    set?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
    disconnect?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
    delete?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
    connect?: DetailNotaInapWhereUniqueInput | DetailNotaInapWhereUniqueInput[]
    update?: DetailNotaInapUpdateWithWhereUniqueWithoutRegPeriksaInput | DetailNotaInapUpdateWithWhereUniqueWithoutRegPeriksaInput[]
    updateMany?: DetailNotaInapUpdateManyWithWhereWithoutRegPeriksaInput | DetailNotaInapUpdateManyWithWhereWithoutRegPeriksaInput[]
    deleteMany?: DetailNotaInapScalarWhereInput | DetailNotaInapScalarWhereInput[]
  }

  export type EnumStatusResepObatFieldUpdateOperationsInput = {
    set?: $Enums.StatusResepObat
  }

  export type NullableEnumTelaahStatusFieldUpdateOperationsInput = {
    set?: $Enums.TelaahStatus | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedEnumStatusBookingOperasiFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBookingOperasi | EnumStatusBookingOperasiFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBookingOperasi[]
    notIn?: $Enums.StatusBookingOperasi[]
    not?: NestedEnumStatusBookingOperasiFilter<$PrismaModel> | $Enums.StatusBookingOperasi
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumStatusBookingOperasiWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBookingOperasi | EnumStatusBookingOperasiFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBookingOperasi[]
    notIn?: $Enums.StatusBookingOperasi[]
    not?: NestedEnumStatusBookingOperasiWithAggregatesFilter<$PrismaModel> | $Enums.StatusBookingOperasi
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusBookingOperasiFilter<$PrismaModel>
    _max?: NestedEnumStatusBookingOperasiFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumStatusBarangFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBarang | EnumStatusBarangFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBarang[]
    notIn?: $Enums.StatusBarang[]
    not?: NestedEnumStatusBarangFilter<$PrismaModel> | $Enums.StatusBarang
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedEnumStatusBarangWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBarang | EnumStatusBarangFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBarang[]
    notIn?: $Enums.StatusBarang[]
    not?: NestedEnumStatusBarangWithAggregatesFilter<$PrismaModel> | $Enums.StatusBarang
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusBarangFilter<$PrismaModel>
    _max?: NestedEnumStatusBarangFilter<$PrismaModel>
  }

  export type NestedEnumCaraMasukFilter<$PrismaModel = never> = {
    equals?: $Enums.CaraMasuk | EnumCaraMasukFieldRefInput<$PrismaModel>
    in?: $Enums.CaraMasuk[]
    notIn?: $Enums.CaraMasuk[]
    not?: NestedEnumCaraMasukFilter<$PrismaModel> | $Enums.CaraMasuk
  }

  export type NestedEnumAlatTransportasiFilter<$PrismaModel = never> = {
    equals?: $Enums.AlatTransportasi | EnumAlatTransportasiFieldRefInput<$PrismaModel>
    in?: $Enums.AlatTransportasi[]
    notIn?: $Enums.AlatTransportasi[]
    not?: NestedEnumAlatTransportasiFilter<$PrismaModel> | $Enums.AlatTransportasi
  }

  export type NestedEnumAlasanKedatanganFilter<$PrismaModel = never> = {
    equals?: $Enums.AlasanKedatangan | EnumAlasanKedatanganFieldRefInput<$PrismaModel>
    in?: $Enums.AlasanKedatangan[]
    notIn?: $Enums.AlasanKedatangan[]
    not?: NestedEnumAlasanKedatanganFilter<$PrismaModel> | $Enums.AlasanKedatangan
  }

  export type NestedEnumCaraMasukWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CaraMasuk | EnumCaraMasukFieldRefInput<$PrismaModel>
    in?: $Enums.CaraMasuk[]
    notIn?: $Enums.CaraMasuk[]
    not?: NestedEnumCaraMasukWithAggregatesFilter<$PrismaModel> | $Enums.CaraMasuk
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCaraMasukFilter<$PrismaModel>
    _max?: NestedEnumCaraMasukFilter<$PrismaModel>
  }

  export type NestedEnumAlatTransportasiWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AlatTransportasi | EnumAlatTransportasiFieldRefInput<$PrismaModel>
    in?: $Enums.AlatTransportasi[]
    notIn?: $Enums.AlatTransportasi[]
    not?: NestedEnumAlatTransportasiWithAggregatesFilter<$PrismaModel> | $Enums.AlatTransportasi
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAlatTransportasiFilter<$PrismaModel>
    _max?: NestedEnumAlatTransportasiFilter<$PrismaModel>
  }

  export type NestedEnumAlasanKedatanganWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AlasanKedatangan | EnumAlasanKedatanganFieldRefInput<$PrismaModel>
    in?: $Enums.AlasanKedatangan[]
    notIn?: $Enums.AlasanKedatangan[]
    not?: NestedEnumAlasanKedatanganWithAggregatesFilter<$PrismaModel> | $Enums.AlasanKedatangan
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAlasanKedatanganFilter<$PrismaModel>
    _max?: NestedEnumAlasanKedatanganFilter<$PrismaModel>
  }

  export type NestedEnumJenisKelaminFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisKelamin | EnumJenisKelaminFieldRefInput<$PrismaModel>
    in?: $Enums.JenisKelamin[]
    notIn?: $Enums.JenisKelamin[]
    not?: NestedEnumJenisKelaminFilter<$PrismaModel> | $Enums.JenisKelamin
  }

  export type NestedEnumGolonganDarahFilter<$PrismaModel = never> = {
    equals?: $Enums.GolonganDarah | EnumGolonganDarahFieldRefInput<$PrismaModel>
    in?: $Enums.GolonganDarah[]
    notIn?: $Enums.GolonganDarah[]
    not?: NestedEnumGolonganDarahFilter<$PrismaModel> | $Enums.GolonganDarah
  }

  export type NestedEnumStatusNikahFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNikah | EnumStatusNikahFieldRefInput<$PrismaModel>
    in?: $Enums.StatusNikah[]
    notIn?: $Enums.StatusNikah[]
    not?: NestedEnumStatusNikahFilter<$PrismaModel> | $Enums.StatusNikah
  }

  export type NestedEnumStatusDokterFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusDokter | EnumStatusDokterFieldRefInput<$PrismaModel>
    in?: $Enums.StatusDokter[]
    notIn?: $Enums.StatusDokter[]
    not?: NestedEnumStatusDokterFilter<$PrismaModel> | $Enums.StatusDokter
  }

  export type NestedEnumJenisKelaminWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisKelamin | EnumJenisKelaminFieldRefInput<$PrismaModel>
    in?: $Enums.JenisKelamin[]
    notIn?: $Enums.JenisKelamin[]
    not?: NestedEnumJenisKelaminWithAggregatesFilter<$PrismaModel> | $Enums.JenisKelamin
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJenisKelaminFilter<$PrismaModel>
    _max?: NestedEnumJenisKelaminFilter<$PrismaModel>
  }

  export type NestedEnumGolonganDarahWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GolonganDarah | EnumGolonganDarahFieldRefInput<$PrismaModel>
    in?: $Enums.GolonganDarah[]
    notIn?: $Enums.GolonganDarah[]
    not?: NestedEnumGolonganDarahWithAggregatesFilter<$PrismaModel> | $Enums.GolonganDarah
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGolonganDarahFilter<$PrismaModel>
    _max?: NestedEnumGolonganDarahFilter<$PrismaModel>
  }

  export type NestedEnumStatusNikahWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNikah | EnumStatusNikahFieldRefInput<$PrismaModel>
    in?: $Enums.StatusNikah[]
    notIn?: $Enums.StatusNikah[]
    not?: NestedEnumStatusNikahWithAggregatesFilter<$PrismaModel> | $Enums.StatusNikah
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusNikahFilter<$PrismaModel>
    _max?: NestedEnumStatusNikahFilter<$PrismaModel>
  }

  export type NestedEnumStatusDokterWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusDokter | EnumStatusDokterFieldRefInput<$PrismaModel>
    in?: $Enums.StatusDokter[]
    notIn?: $Enums.StatusDokter[]
    not?: NestedEnumStatusDokterWithAggregatesFilter<$PrismaModel> | $Enums.StatusDokter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusDokterFilter<$PrismaModel>
    _max?: NestedEnumStatusDokterFilter<$PrismaModel>
  }

  export type NestedEnumStatusKamarFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusKamar | EnumStatusKamarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusKamar[]
    notIn?: $Enums.StatusKamar[]
    not?: NestedEnumStatusKamarFilter<$PrismaModel> | $Enums.StatusKamar
  }

  export type NestedEnumKelasKamarFilter<$PrismaModel = never> = {
    equals?: $Enums.KelasKamar | EnumKelasKamarFieldRefInput<$PrismaModel>
    in?: $Enums.KelasKamar[]
    notIn?: $Enums.KelasKamar[]
    not?: NestedEnumKelasKamarFilter<$PrismaModel> | $Enums.KelasKamar
  }

  export type NestedEnumStatusDataFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusData | EnumStatusDataFieldRefInput<$PrismaModel>
    in?: $Enums.StatusData[]
    notIn?: $Enums.StatusData[]
    not?: NestedEnumStatusDataFilter<$PrismaModel> | $Enums.StatusData
  }

  export type NestedEnumStatusKamarWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusKamar | EnumStatusKamarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusKamar[]
    notIn?: $Enums.StatusKamar[]
    not?: NestedEnumStatusKamarWithAggregatesFilter<$PrismaModel> | $Enums.StatusKamar
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusKamarFilter<$PrismaModel>
    _max?: NestedEnumStatusKamarFilter<$PrismaModel>
  }

  export type NestedEnumKelasKamarWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.KelasKamar | EnumKelasKamarFieldRefInput<$PrismaModel>
    in?: $Enums.KelasKamar[]
    notIn?: $Enums.KelasKamar[]
    not?: NestedEnumKelasKamarWithAggregatesFilter<$PrismaModel> | $Enums.KelasKamar
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumKelasKamarFilter<$PrismaModel>
    _max?: NestedEnumKelasKamarFilter<$PrismaModel>
  }

  export type NestedEnumStatusDataWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusData | EnumStatusDataFieldRefInput<$PrismaModel>
    in?: $Enums.StatusData[]
    notIn?: $Enums.StatusData[]
    not?: NestedEnumStatusDataWithAggregatesFilter<$PrismaModel> | $Enums.StatusData
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusDataFilter<$PrismaModel>
    _max?: NestedEnumStatusDataFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedEnumStatusPeriksaLabNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPeriksaLab | EnumStatusPeriksaLabFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusPeriksaLab[] | null
    notIn?: $Enums.StatusPeriksaLab[] | null
    not?: NestedEnumStatusPeriksaLabNullableFilter<$PrismaModel> | $Enums.StatusPeriksaLab | null
  }

  export type NestedEnumKategoriPeriksaLabNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.KategoriPeriksaLab | EnumKategoriPeriksaLabFieldRefInput<$PrismaModel> | null
    in?: $Enums.KategoriPeriksaLab[] | null
    notIn?: $Enums.KategoriPeriksaLab[] | null
    not?: NestedEnumKategoriPeriksaLabNullableFilter<$PrismaModel> | $Enums.KategoriPeriksaLab | null
  }

  export type NestedEnumStatusPeriksaLabNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPeriksaLab | EnumStatusPeriksaLabFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusPeriksaLab[] | null
    notIn?: $Enums.StatusPeriksaLab[] | null
    not?: NestedEnumStatusPeriksaLabNullableWithAggregatesFilter<$PrismaModel> | $Enums.StatusPeriksaLab | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumStatusPeriksaLabNullableFilter<$PrismaModel>
    _max?: NestedEnumStatusPeriksaLabNullableFilter<$PrismaModel>
  }

  export type NestedEnumKategoriPeriksaLabNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.KategoriPeriksaLab | EnumKategoriPeriksaLabFieldRefInput<$PrismaModel> | null
    in?: $Enums.KategoriPeriksaLab[] | null
    notIn?: $Enums.KategoriPeriksaLab[] | null
    not?: NestedEnumKategoriPeriksaLabNullableWithAggregatesFilter<$PrismaModel> | $Enums.KategoriPeriksaLab | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumKategoriPeriksaLabNullableFilter<$PrismaModel>
    _max?: NestedEnumKategoriPeriksaLabNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumGolDarahNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.GolDarah | EnumGolDarahFieldRefInput<$PrismaModel> | null
    in?: $Enums.GolDarah[] | null
    notIn?: $Enums.GolDarah[] | null
    not?: NestedEnumGolDarahNullableFilter<$PrismaModel> | $Enums.GolDarah | null
  }

  export type NestedEnumStatusNikahNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNikah | EnumStatusNikahFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusNikah[] | null
    notIn?: $Enums.StatusNikah[] | null
    not?: NestedEnumStatusNikahNullableFilter<$PrismaModel> | $Enums.StatusNikah | null
  }

  export type NestedEnumStatusPetugasNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPetugas | EnumStatusPetugasFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusPetugas[] | null
    notIn?: $Enums.StatusPetugas[] | null
    not?: NestedEnumStatusPetugasNullableFilter<$PrismaModel> | $Enums.StatusPetugas | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumGolDarahNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GolDarah | EnumGolDarahFieldRefInput<$PrismaModel> | null
    in?: $Enums.GolDarah[] | null
    notIn?: $Enums.GolDarah[] | null
    not?: NestedEnumGolDarahNullableWithAggregatesFilter<$PrismaModel> | $Enums.GolDarah | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumGolDarahNullableFilter<$PrismaModel>
    _max?: NestedEnumGolDarahNullableFilter<$PrismaModel>
  }

  export type NestedEnumStatusNikahNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusNikah | EnumStatusNikahFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusNikah[] | null
    notIn?: $Enums.StatusNikah[] | null
    not?: NestedEnumStatusNikahNullableWithAggregatesFilter<$PrismaModel> | $Enums.StatusNikah | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumStatusNikahNullableFilter<$PrismaModel>
    _max?: NestedEnumStatusNikahNullableFilter<$PrismaModel>
  }

  export type NestedEnumStatusPetugasNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPetugas | EnumStatusPetugasFieldRefInput<$PrismaModel> | null
    in?: $Enums.StatusPetugas[] | null
    notIn?: $Enums.StatusPetugas[] | null
    not?: NestedEnumStatusPetugasNullableWithAggregatesFilter<$PrismaModel> | $Enums.StatusPetugas | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumStatusPetugasNullableFilter<$PrismaModel>
    _max?: NestedEnumStatusPetugasNullableFilter<$PrismaModel>
  }

  export type NestedEnumPoliklinikStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PoliklinikStatus | EnumPoliklinikStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PoliklinikStatus[]
    notIn?: $Enums.PoliklinikStatus[]
    not?: NestedEnumPoliklinikStatusFilter<$PrismaModel> | $Enums.PoliklinikStatus
  }

  export type NestedEnumPoliklinikStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PoliklinikStatus | EnumPoliklinikStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PoliklinikStatus[]
    notIn?: $Enums.PoliklinikStatus[]
    not?: NestedEnumPoliklinikStatusWithAggregatesFilter<$PrismaModel> | $Enums.PoliklinikStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPoliklinikStatusFilter<$PrismaModel>
    _max?: NestedEnumPoliklinikStatusFilter<$PrismaModel>
  }

  export type NestedEnumStatusRegPeriksaFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusRegPeriksa | EnumStatusRegPeriksaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusRegPeriksa[]
    notIn?: $Enums.StatusRegPeriksa[]
    not?: NestedEnumStatusRegPeriksaFilter<$PrismaModel> | $Enums.StatusRegPeriksa
  }

  export type NestedEnumStatusDaftarFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusDaftar | EnumStatusDaftarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusDaftar[]
    notIn?: $Enums.StatusDaftar[]
    not?: NestedEnumStatusDaftarFilter<$PrismaModel> | $Enums.StatusDaftar
  }

  export type NestedEnumStatusLanjutFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusLanjut | EnumStatusLanjutFieldRefInput<$PrismaModel>
    in?: $Enums.StatusLanjut[]
    notIn?: $Enums.StatusLanjut[]
    not?: NestedEnumStatusLanjutFilter<$PrismaModel> | $Enums.StatusLanjut
  }

  export type NestedEnumStatusUmurFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusUmur | EnumStatusUmurFieldRefInput<$PrismaModel>
    in?: $Enums.StatusUmur[]
    notIn?: $Enums.StatusUmur[]
    not?: NestedEnumStatusUmurFilter<$PrismaModel> | $Enums.StatusUmur
  }

  export type NestedEnumStatusBayarFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBayar | EnumStatusBayarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBayar[]
    notIn?: $Enums.StatusBayar[]
    not?: NestedEnumStatusBayarFilter<$PrismaModel> | $Enums.StatusBayar
  }

  export type NestedEnumStatusPoliFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPoli | EnumStatusPoliFieldRefInput<$PrismaModel>
    in?: $Enums.StatusPoli[]
    notIn?: $Enums.StatusPoli[]
    not?: NestedEnumStatusPoliFilter<$PrismaModel> | $Enums.StatusPoli
  }

  export type NestedEnumStatusRegPeriksaWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusRegPeriksa | EnumStatusRegPeriksaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusRegPeriksa[]
    notIn?: $Enums.StatusRegPeriksa[]
    not?: NestedEnumStatusRegPeriksaWithAggregatesFilter<$PrismaModel> | $Enums.StatusRegPeriksa
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusRegPeriksaFilter<$PrismaModel>
    _max?: NestedEnumStatusRegPeriksaFilter<$PrismaModel>
  }

  export type NestedEnumStatusDaftarWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusDaftar | EnumStatusDaftarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusDaftar[]
    notIn?: $Enums.StatusDaftar[]
    not?: NestedEnumStatusDaftarWithAggregatesFilter<$PrismaModel> | $Enums.StatusDaftar
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusDaftarFilter<$PrismaModel>
    _max?: NestedEnumStatusDaftarFilter<$PrismaModel>
  }

  export type NestedEnumStatusLanjutWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusLanjut | EnumStatusLanjutFieldRefInput<$PrismaModel>
    in?: $Enums.StatusLanjut[]
    notIn?: $Enums.StatusLanjut[]
    not?: NestedEnumStatusLanjutWithAggregatesFilter<$PrismaModel> | $Enums.StatusLanjut
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusLanjutFilter<$PrismaModel>
    _max?: NestedEnumStatusLanjutFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedEnumStatusUmurWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusUmur | EnumStatusUmurFieldRefInput<$PrismaModel>
    in?: $Enums.StatusUmur[]
    notIn?: $Enums.StatusUmur[]
    not?: NestedEnumStatusUmurWithAggregatesFilter<$PrismaModel> | $Enums.StatusUmur
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusUmurFilter<$PrismaModel>
    _max?: NestedEnumStatusUmurFilter<$PrismaModel>
  }

  export type NestedEnumStatusBayarWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBayar | EnumStatusBayarFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBayar[]
    notIn?: $Enums.StatusBayar[]
    not?: NestedEnumStatusBayarWithAggregatesFilter<$PrismaModel> | $Enums.StatusBayar
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusBayarFilter<$PrismaModel>
    _max?: NestedEnumStatusBayarFilter<$PrismaModel>
  }

  export type NestedEnumStatusPoliWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPoli | EnumStatusPoliFieldRefInput<$PrismaModel>
    in?: $Enums.StatusPoli[]
    notIn?: $Enums.StatusPoli[]
    not?: NestedEnumStatusPoliWithAggregatesFilter<$PrismaModel> | $Enums.StatusPoli
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusPoliFilter<$PrismaModel>
    _max?: NestedEnumStatusPoliFilter<$PrismaModel>
  }

  export type NestedEnumStatusResepObatFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusResepObat | EnumStatusResepObatFieldRefInput<$PrismaModel>
    in?: $Enums.StatusResepObat[]
    notIn?: $Enums.StatusResepObat[]
    not?: NestedEnumStatusResepObatFilter<$PrismaModel> | $Enums.StatusResepObat
  }

  export type NestedEnumStatusResepObatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusResepObat | EnumStatusResepObatFieldRefInput<$PrismaModel>
    in?: $Enums.StatusResepObat[]
    notIn?: $Enums.StatusResepObat[]
    not?: NestedEnumStatusResepObatWithAggregatesFilter<$PrismaModel> | $Enums.StatusResepObat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusResepObatFilter<$PrismaModel>
    _max?: NestedEnumStatusResepObatFilter<$PrismaModel>
  }

  export type NestedEnumTelaahStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.TelaahStatus | EnumTelaahStatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.TelaahStatus[] | null
    notIn?: $Enums.TelaahStatus[] | null
    not?: NestedEnumTelaahStatusNullableFilter<$PrismaModel> | $Enums.TelaahStatus | null
  }

  export type NestedEnumTelaahStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TelaahStatus | EnumTelaahStatusFieldRefInput<$PrismaModel> | null
    in?: $Enums.TelaahStatus[] | null
    notIn?: $Enums.TelaahStatus[] | null
    not?: NestedEnumTelaahStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.TelaahStatus | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumTelaahStatusNullableFilter<$PrismaModel>
    _max?: NestedEnumTelaahStatusNullableFilter<$PrismaModel>
  }

  export type RegPeriksaCreateWithoutDetailNotaInapInput = {
    no_reg: string
    no_rawat: string
    tgl_registrasi: Date | string
    jam_reg: Date | string
    kd_dokter: string
    no_rkm_medis: string
    kd_poli: string
    p_jawab: string
    almt_pj: string
    hubunganpj: string
    biaya_reg: number
    stts: $Enums.StatusRegPeriksa
    stts_daftar: $Enums.StatusDaftar
    status_lanjut: $Enums.StatusLanjut
    kd_pj: string
    umurdaftar: number
    sttsumur: $Enums.StatusUmur
    status_bayar: $Enums.StatusBayar
    status_poli: $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanCreateNestedManyWithoutRegPeriksaInput
  }

  export type RegPeriksaUncheckedCreateWithoutDetailNotaInapInput = {
    no_reg: string
    no_rawat: string
    tgl_registrasi: Date | string
    jam_reg: Date | string
    kd_dokter: string
    no_rkm_medis: string
    kd_poli: string
    p_jawab: string
    almt_pj: string
    hubunganpj: string
    biaya_reg: number
    stts: $Enums.StatusRegPeriksa
    stts_daftar: $Enums.StatusDaftar
    status_lanjut: $Enums.StatusLanjut
    kd_pj: string
    umurdaftar: number
    sttsumur: $Enums.StatusUmur
    status_bayar: $Enums.StatusBayar
    status_poli: $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanUncheckedCreateNestedManyWithoutRegPeriksaInput
  }

  export type RegPeriksaCreateOrConnectWithoutDetailNotaInapInput = {
    where: RegPeriksaWhereUniqueInput
    create: XOR<RegPeriksaCreateWithoutDetailNotaInapInput, RegPeriksaUncheckedCreateWithoutDetailNotaInapInput>
  }

  export type RegPeriksaUpsertWithoutDetailNotaInapInput = {
    update: XOR<RegPeriksaUpdateWithoutDetailNotaInapInput, RegPeriksaUncheckedUpdateWithoutDetailNotaInapInput>
    create: XOR<RegPeriksaCreateWithoutDetailNotaInapInput, RegPeriksaUncheckedCreateWithoutDetailNotaInapInput>
    where?: RegPeriksaWhereInput
  }

  export type RegPeriksaUpdateToOneWithWhereWithoutDetailNotaInapInput = {
    where?: RegPeriksaWhereInput
    data: XOR<RegPeriksaUpdateWithoutDetailNotaInapInput, RegPeriksaUncheckedUpdateWithoutDetailNotaInapInput>
  }

  export type RegPeriksaUpdateWithoutDetailNotaInapInput = {
    no_reg?: StringFieldUpdateOperationsInput | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_registrasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_reg?: DateTimeFieldUpdateOperationsInput | Date | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    no_rkm_medis?: StringFieldUpdateOperationsInput | string
    kd_poli?: StringFieldUpdateOperationsInput | string
    p_jawab?: StringFieldUpdateOperationsInput | string
    almt_pj?: StringFieldUpdateOperationsInput | string
    hubunganpj?: StringFieldUpdateOperationsInput | string
    biaya_reg?: FloatFieldUpdateOperationsInput | number
    stts?: EnumStatusRegPeriksaFieldUpdateOperationsInput | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFieldUpdateOperationsInput | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFieldUpdateOperationsInput | $Enums.StatusLanjut
    kd_pj?: StringFieldUpdateOperationsInput | string
    umurdaftar?: IntFieldUpdateOperationsInput | number
    sttsumur?: EnumStatusUmurFieldUpdateOperationsInput | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFieldUpdateOperationsInput | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFieldUpdateOperationsInput | $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanUpdateManyWithoutRegPeriksaNestedInput
  }

  export type RegPeriksaUncheckedUpdateWithoutDetailNotaInapInput = {
    no_reg?: StringFieldUpdateOperationsInput | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_registrasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_reg?: DateTimeFieldUpdateOperationsInput | Date | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    no_rkm_medis?: StringFieldUpdateOperationsInput | string
    kd_poli?: StringFieldUpdateOperationsInput | string
    p_jawab?: StringFieldUpdateOperationsInput | string
    almt_pj?: StringFieldUpdateOperationsInput | string
    hubunganpj?: StringFieldUpdateOperationsInput | string
    biaya_reg?: FloatFieldUpdateOperationsInput | number
    stts?: EnumStatusRegPeriksaFieldUpdateOperationsInput | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFieldUpdateOperationsInput | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFieldUpdateOperationsInput | $Enums.StatusLanjut
    kd_pj?: StringFieldUpdateOperationsInput | string
    umurdaftar?: IntFieldUpdateOperationsInput | number
    sttsumur?: EnumStatusUmurFieldUpdateOperationsInput | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFieldUpdateOperationsInput | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFieldUpdateOperationsInput | $Enums.StatusPoli
    detailNotaJalan?: DetailNotaJalanUncheckedUpdateManyWithoutRegPeriksaNestedInput
  }

  export type RegPeriksaCreateWithoutDetailNotaJalanInput = {
    no_reg: string
    no_rawat: string
    tgl_registrasi: Date | string
    jam_reg: Date | string
    kd_dokter: string
    no_rkm_medis: string
    kd_poli: string
    p_jawab: string
    almt_pj: string
    hubunganpj: string
    biaya_reg: number
    stts: $Enums.StatusRegPeriksa
    stts_daftar: $Enums.StatusDaftar
    status_lanjut: $Enums.StatusLanjut
    kd_pj: string
    umurdaftar: number
    sttsumur: $Enums.StatusUmur
    status_bayar: $Enums.StatusBayar
    status_poli: $Enums.StatusPoli
    detailNotaInap?: DetailNotaInapCreateNestedManyWithoutRegPeriksaInput
  }

  export type RegPeriksaUncheckedCreateWithoutDetailNotaJalanInput = {
    no_reg: string
    no_rawat: string
    tgl_registrasi: Date | string
    jam_reg: Date | string
    kd_dokter: string
    no_rkm_medis: string
    kd_poli: string
    p_jawab: string
    almt_pj: string
    hubunganpj: string
    biaya_reg: number
    stts: $Enums.StatusRegPeriksa
    stts_daftar: $Enums.StatusDaftar
    status_lanjut: $Enums.StatusLanjut
    kd_pj: string
    umurdaftar: number
    sttsumur: $Enums.StatusUmur
    status_bayar: $Enums.StatusBayar
    status_poli: $Enums.StatusPoli
    detailNotaInap?: DetailNotaInapUncheckedCreateNestedManyWithoutRegPeriksaInput
  }

  export type RegPeriksaCreateOrConnectWithoutDetailNotaJalanInput = {
    where: RegPeriksaWhereUniqueInput
    create: XOR<RegPeriksaCreateWithoutDetailNotaJalanInput, RegPeriksaUncheckedCreateWithoutDetailNotaJalanInput>
  }

  export type RegPeriksaUpsertWithoutDetailNotaJalanInput = {
    update: XOR<RegPeriksaUpdateWithoutDetailNotaJalanInput, RegPeriksaUncheckedUpdateWithoutDetailNotaJalanInput>
    create: XOR<RegPeriksaCreateWithoutDetailNotaJalanInput, RegPeriksaUncheckedCreateWithoutDetailNotaJalanInput>
    where?: RegPeriksaWhereInput
  }

  export type RegPeriksaUpdateToOneWithWhereWithoutDetailNotaJalanInput = {
    where?: RegPeriksaWhereInput
    data: XOR<RegPeriksaUpdateWithoutDetailNotaJalanInput, RegPeriksaUncheckedUpdateWithoutDetailNotaJalanInput>
  }

  export type RegPeriksaUpdateWithoutDetailNotaJalanInput = {
    no_reg?: StringFieldUpdateOperationsInput | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_registrasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_reg?: DateTimeFieldUpdateOperationsInput | Date | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    no_rkm_medis?: StringFieldUpdateOperationsInput | string
    kd_poli?: StringFieldUpdateOperationsInput | string
    p_jawab?: StringFieldUpdateOperationsInput | string
    almt_pj?: StringFieldUpdateOperationsInput | string
    hubunganpj?: StringFieldUpdateOperationsInput | string
    biaya_reg?: FloatFieldUpdateOperationsInput | number
    stts?: EnumStatusRegPeriksaFieldUpdateOperationsInput | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFieldUpdateOperationsInput | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFieldUpdateOperationsInput | $Enums.StatusLanjut
    kd_pj?: StringFieldUpdateOperationsInput | string
    umurdaftar?: IntFieldUpdateOperationsInput | number
    sttsumur?: EnumStatusUmurFieldUpdateOperationsInput | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFieldUpdateOperationsInput | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFieldUpdateOperationsInput | $Enums.StatusPoli
    detailNotaInap?: DetailNotaInapUpdateManyWithoutRegPeriksaNestedInput
  }

  export type RegPeriksaUncheckedUpdateWithoutDetailNotaJalanInput = {
    no_reg?: StringFieldUpdateOperationsInput | string
    no_rawat?: StringFieldUpdateOperationsInput | string
    tgl_registrasi?: DateTimeFieldUpdateOperationsInput | Date | string
    jam_reg?: DateTimeFieldUpdateOperationsInput | Date | string
    kd_dokter?: StringFieldUpdateOperationsInput | string
    no_rkm_medis?: StringFieldUpdateOperationsInput | string
    kd_poli?: StringFieldUpdateOperationsInput | string
    p_jawab?: StringFieldUpdateOperationsInput | string
    almt_pj?: StringFieldUpdateOperationsInput | string
    hubunganpj?: StringFieldUpdateOperationsInput | string
    biaya_reg?: FloatFieldUpdateOperationsInput | number
    stts?: EnumStatusRegPeriksaFieldUpdateOperationsInput | $Enums.StatusRegPeriksa
    stts_daftar?: EnumStatusDaftarFieldUpdateOperationsInput | $Enums.StatusDaftar
    status_lanjut?: EnumStatusLanjutFieldUpdateOperationsInput | $Enums.StatusLanjut
    kd_pj?: StringFieldUpdateOperationsInput | string
    umurdaftar?: IntFieldUpdateOperationsInput | number
    sttsumur?: EnumStatusUmurFieldUpdateOperationsInput | $Enums.StatusUmur
    status_bayar?: EnumStatusBayarFieldUpdateOperationsInput | $Enums.StatusBayar
    status_poli?: EnumStatusPoliFieldUpdateOperationsInput | $Enums.StatusPoli
    detailNotaInap?: DetailNotaInapUncheckedUpdateManyWithoutRegPeriksaNestedInput
  }

  export type DetailNotaJalanCreateWithoutRegPeriksaInput = {
    namaBayar: string
    besarppn: number
    besarBayar: number
  }

  export type DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput = {
    namaBayar: string
    besarppn: number
    besarBayar: number
  }

  export type DetailNotaJalanCreateOrConnectWithoutRegPeriksaInput = {
    where: DetailNotaJalanWhereUniqueInput
    create: XOR<DetailNotaJalanCreateWithoutRegPeriksaInput, DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput>
  }

  export type DetailNotaJalanCreateManyRegPeriksaInputEnvelope = {
    data: DetailNotaJalanCreateManyRegPeriksaInput | DetailNotaJalanCreateManyRegPeriksaInput[]
    skipDuplicates?: boolean
  }

  export type DetailNotaInapCreateWithoutRegPeriksaInput = {
    namaBayar: string
    besarPpn: number
    besarBayar: number
  }

  export type DetailNotaInapUncheckedCreateWithoutRegPeriksaInput = {
    namaBayar: string
    besarPpn: number
    besarBayar: number
  }

  export type DetailNotaInapCreateOrConnectWithoutRegPeriksaInput = {
    where: DetailNotaInapWhereUniqueInput
    create: XOR<DetailNotaInapCreateWithoutRegPeriksaInput, DetailNotaInapUncheckedCreateWithoutRegPeriksaInput>
  }

  export type DetailNotaInapCreateManyRegPeriksaInputEnvelope = {
    data: DetailNotaInapCreateManyRegPeriksaInput | DetailNotaInapCreateManyRegPeriksaInput[]
    skipDuplicates?: boolean
  }

  export type DetailNotaJalanUpsertWithWhereUniqueWithoutRegPeriksaInput = {
    where: DetailNotaJalanWhereUniqueInput
    update: XOR<DetailNotaJalanUpdateWithoutRegPeriksaInput, DetailNotaJalanUncheckedUpdateWithoutRegPeriksaInput>
    create: XOR<DetailNotaJalanCreateWithoutRegPeriksaInput, DetailNotaJalanUncheckedCreateWithoutRegPeriksaInput>
  }

  export type DetailNotaJalanUpdateWithWhereUniqueWithoutRegPeriksaInput = {
    where: DetailNotaJalanWhereUniqueInput
    data: XOR<DetailNotaJalanUpdateWithoutRegPeriksaInput, DetailNotaJalanUncheckedUpdateWithoutRegPeriksaInput>
  }

  export type DetailNotaJalanUpdateManyWithWhereWithoutRegPeriksaInput = {
    where: DetailNotaJalanScalarWhereInput
    data: XOR<DetailNotaJalanUpdateManyMutationInput, DetailNotaJalanUncheckedUpdateManyWithoutRegPeriksaInput>
  }

  export type DetailNotaJalanScalarWhereInput = {
    AND?: DetailNotaJalanScalarWhereInput | DetailNotaJalanScalarWhereInput[]
    OR?: DetailNotaJalanScalarWhereInput[]
    NOT?: DetailNotaJalanScalarWhereInput | DetailNotaJalanScalarWhereInput[]
    noRawat?: StringFilter<"DetailNotaJalan"> | string
    namaBayar?: StringFilter<"DetailNotaJalan"> | string
    besarppn?: FloatFilter<"DetailNotaJalan"> | number
    besarBayar?: FloatFilter<"DetailNotaJalan"> | number
  }

  export type DetailNotaInapUpsertWithWhereUniqueWithoutRegPeriksaInput = {
    where: DetailNotaInapWhereUniqueInput
    update: XOR<DetailNotaInapUpdateWithoutRegPeriksaInput, DetailNotaInapUncheckedUpdateWithoutRegPeriksaInput>
    create: XOR<DetailNotaInapCreateWithoutRegPeriksaInput, DetailNotaInapUncheckedCreateWithoutRegPeriksaInput>
  }

  export type DetailNotaInapUpdateWithWhereUniqueWithoutRegPeriksaInput = {
    where: DetailNotaInapWhereUniqueInput
    data: XOR<DetailNotaInapUpdateWithoutRegPeriksaInput, DetailNotaInapUncheckedUpdateWithoutRegPeriksaInput>
  }

  export type DetailNotaInapUpdateManyWithWhereWithoutRegPeriksaInput = {
    where: DetailNotaInapScalarWhereInput
    data: XOR<DetailNotaInapUpdateManyMutationInput, DetailNotaInapUncheckedUpdateManyWithoutRegPeriksaInput>
  }

  export type DetailNotaInapScalarWhereInput = {
    AND?: DetailNotaInapScalarWhereInput | DetailNotaInapScalarWhereInput[]
    OR?: DetailNotaInapScalarWhereInput[]
    NOT?: DetailNotaInapScalarWhereInput | DetailNotaInapScalarWhereInput[]
    noRawat?: StringFilter<"DetailNotaInap"> | string
    namaBayar?: StringFilter<"DetailNotaInap"> | string
    besarPpn?: FloatFilter<"DetailNotaInap"> | number
    besarBayar?: FloatFilter<"DetailNotaInap"> | number
  }

  export type DetailNotaJalanCreateManyRegPeriksaInput = {
    namaBayar: string
    besarppn: number
    besarBayar: number
  }

  export type DetailNotaInapCreateManyRegPeriksaInput = {
    namaBayar: string
    besarPpn: number
    besarBayar: number
  }

  export type DetailNotaJalanUpdateWithoutRegPeriksaInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarppn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaJalanUncheckedUpdateWithoutRegPeriksaInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarppn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaJalanUncheckedUpdateManyWithoutRegPeriksaInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarppn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaInapUpdateWithoutRegPeriksaInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarPpn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaInapUncheckedUpdateWithoutRegPeriksaInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarPpn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }

  export type DetailNotaInapUncheckedUpdateManyWithoutRegPeriksaInput = {
    namaBayar?: StringFieldUpdateOperationsInput | string
    besarPpn?: FloatFieldUpdateOperationsInput | number
    besarBayar?: FloatFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}
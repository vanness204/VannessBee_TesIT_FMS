// ============================================================
// SOAL 3 (Backend) — "Bikin Rekap Laporan Absensi"
// ============================================================
//
// 🎯 GAMBARAN:
// HR butuh laporan rekap absensi bulanan. Kamu harus ngolah
// data absensi mentah jadi laporan yang rapi.
//
// Contoh: "Januari 2024 — Andi hadir 2 hari, telat 0, absen 0"
//
// ============================================================

import { employees, attendances, leaves, departments } from "../shared/store";
import type { Employee, Attendance, AttendanceSummary, Leave } from "../shared/types";

// ═══════════════════════════════════════════════════════════
// TUGAS KAMU:
// ═══════════════════════════════════════════════════════════
//
// 1. getAttendanceSummary(month, year) → array laporan
//
//    a. Filter attendance berdasarkan bulan & tahun
//    b. Kelompokkan per karyawan
//    c. Hitung untuk tiap karyawan:
//       - totalPresent  → jumlah status "present"
//       - totalLate     → jumlah status "late"
//       - totalAbsent   → jumlah status "absent"
//       - totalLeave    → jumlah status "leave"
//       - totalDays     = jumlah semua
//    d. Gabung dengan data karyawan (nama + departemen)
//    e. Urutkan dari yang paling sering absen
//    f. Return array AttendanceSummary
//
//    CONTOH OUTPUT:
//      [
//        { employeeId: 106, employeeName: "Fitri Handayani", department: "Marketing",
//          totalPresent: 0, totalLate: 0, totalAbsent: 1, totalLeave: 1, totalDays: 2 },
//        { employeeId: 101, employeeName: "Sari Dewi", department: "HR",
//          totalPresent: 2, totalLate: 0, totalAbsent: 0, totalLeave: 0, totalDays: 2 },
//      ]
//
// 2. printMonthlyReport(summaries) — CETAK KE TERMINAL
//
//    a. Cetak header "📊 REKAP ABSENSI — January 2024"
//    b. Buat tabel dengan kolom:
//       No | Nama | Departemen | Hadir | Telat | Absen | Cuti | %
//    c. % Kehadiran = (hadir + telat) / total × 100
//       Kalau total = 0, tulis "-"
//    d. Gunakan padding atau formatting biar rapi
//
//    CONTOH:
//      📊 REKAP ABSENSI — January 2024
//      No  Nama              Dept          Hadir  Telat  Absen  Cuti     %
//      1   Fitri Handayani   Marketing         0      0      1      1   0.0%
//      2   Sari Dewi         HR                2      0      0      0 100.0%
//
// 3. getPendingLeaves() → array cuti yang pending
//
//    a. Filter leaves yang statusnya "pending"
//    b. Urutkan dari yang paling lama diajukan
//    c. Return array
// ═══════════════════════════════════════════════════════════

function getAttendanceSummary(month: string, year: number): AttendanceSummary[] {
  const monthIndex = new Date(`${month} 1, ${year}`).getMonth();

  const filtered = attendances.filter(a => {
    const d = new Date(a.date);
    return d.getFullYear() === year && d.getMonth() === monthIndex;
  });

  const summaries: AttendanceSummary[] = [];

  for (const emp of employees) {

    const empAttendance = filtered.filter(a => a.employeeId === emp.id);

    if (empAttendance.length === 0) continue;

    const dept = departments.find(d => d.id === emp.departmentId);

    summaries.push({
      employeeId: emp.id,
      employeeName: emp.name,
      department: dept?.name ?? "-",
      totalPresent: empAttendance.filter(a => a.status === "present").length,
      totalLate: empAttendance.filter(a => a.status === "late").length,
      totalAbsent: empAttendance.filter(a => a.status === "absent").length,
      totalLeave: empAttendance.filter(a => a.status === "leave").length,
      totalDays: empAttendance.length
    });
  }

  summaries.sort((a, b) => b.totalAbsent - a.totalAbsent);

  return summaries;
}

function printMonthlyReport(summaries: AttendanceSummary[]): void {
   console.log("📊 REKAP ABSENSI\n");

  console.log(
    "No".padEnd(4) +
    "Nama".padEnd(22) +
    "Dept".padEnd(15) +
    "Hadir".padStart(7) +
    "Telat".padStart(7) +
    "Absen".padStart(7) +
    "Cuti".padStart(7) +
    "%".padStart(8)
  );

  summaries.forEach((s, i) => {

    const persen =
      s.totalDays === 0
        ? "-"
        : (((s.totalPresent + s.totalLate) / s.totalDays) * 100).toFixed(1) + "%";

    console.log(
      String(i + 1).padEnd(4) +
      s.employeeName.padEnd(22) +
      s.department.padEnd(15) +
      String(s.totalPresent).padStart(7) +
      String(s.totalLate).padStart(7) +
      String(s.totalAbsent).padStart(7) +
      String(s.totalLeave).padStart(7) +
      persen.padStart(8)
    );
  });
}

function getPendingLeaves(): Leave[] {
 return leaves
    .filter(l => l.status === "pending")
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() -
        new Date(b.createdAt).getTime()
    );

}

// ═══════════════════════════════════════════════════════════
// TES
// ═══════════════════════════════════════════════════════════

function test() {
  console.log("🧪 Testing Attendance Report...\n");
  let failed = false;

  const summary = getAttendanceSummary("January", 2024);
  if (summary.length === 0) { console.log("❌ getAttendanceSummary — kosong (Not implemented?)"); failed = true; }
  else console.log(`✅ getAttendanceSummary: ${summary.length} karyawan`);

  printMonthlyReport(summary);

  console.log("\n📋 Pending Leaves:");
  const pending = getPendingLeaves();
  if (pending.length === 0) { console.log("⚠️  getPendingLeaves — kosong (mungkin belum ada data pending)"); }
  else {
    pending.forEach((l) => {
      console.log(`  ${l.id}: Karyawan ${l.employeeId} — ${l.type} (${l.status})`);
    });
  }

  if (failed) process.exit(1);
  console.log("\n✅ Test selesai.");
}

const isMain = process.argv[1] && (
  process.argv[1] === __filename ||
  process.argv[1].replace(/\\/g, "/").endsWith("backend/soal_3.ts")
);
if (isMain) test();

// ═══════════════════════════════════════════════════════════
// PERTANYAAN WAJIB — jawab di komentar bawah:
// ═══════════════════════════════════════════════════════════
//
// Q1: Kamu pake Map/Object buat group by di JavaScript. Kalo
//     pake SQL, GROUP BY bisa lebih pendek. Tulis SQL query
//     untuk dapetin total kehadiran per karyawan 1 bulan.
//
// Q2: Waktu hitung % kehadiran, karyawan yang cuti apakah
//     dianggap "tidak hadir"? Atau tidak dihitung? Jelaskan.
//
// Q3: Ada karyawan dengan isActive: false. Apakah dia tetap
//     muncul di laporan? Jelaskan alasan kamu.
//
// Q4: printMonthlyReport sekarang cetak ke terminal. Kalau HR
//     mau export ke CSV juga, desain seperti apa yang
//     mendukung dua format output sekaligus?
// ═══════════════════════════════════════════════════════════

// JAWABAN Q1:
// SELECT employeeId,
//        SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) AS total_hadir
// FROM attendances
// WHERE date BETWEEN '2024-01-01' AND '2024-01-31'
// GROUP BY employeeId;

// JAWABAN Q2:
// Menurut saya cuti sebaiknya tidak dianggap tidak hadir karena
// cuti merupakan izin yang sudah disetujui perusahaan. 
// Saat menghitung persentase kehadiran, data cuti bisa dikeluarkan dari total hari kerja agar hasilnya lebih adil.

// JAWABAN Q3:
//  Saya akan tetap menampilkannya jika laporan tersebut adalah laporan untuk periode ketika karyawan masih bekerja.
//  Namun jika laporan hanya untuk karyawan aktif saat ini, maka data dengan isActive = false bisa disembunyikan menggunakan filter.

// JAWABAN Q4:
// Saya akan memisahkan proses pembuatan data dengan proses output.
// Misalnya satu fungsi hanya membuat data laporan, kemudian hasilnya
// bisa digunakan oleh fungsi print ke terminal atau diexport ke CSV.
// Dengan begitu logika perhitungan tidak perlu ditulis dua kali.

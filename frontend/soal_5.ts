// ============================================================
// SOAL 5 (Frontend) — "Tampilan Daftar Karyawan"
// ============================================================
//
// 🎯 GAMBARAN:
// Bikin halaman daftar karyawan yang nampilin data dari
// store.ts. Setiap karyawan harus ada status kehadiran
// HARI INI. Karena data cuma sampai Jan 2024, kita pake
// tanggal demo: 2024-01-15.
//
// ============================================================

import { employees, attendances, departments } from "../shared/store";
import type { Employee } from "../shared/types";

const TODAY = "2024-01-15";

// ═══════════════════════════════════════════════════════════
// TUGAS KAMU:
// ═══════════════════════════════════════════════════════════
//
// 1. getTodayStatus(employeeId) → string
//
//    Cari attendance untuk karyawan tersebut pada tanggal TODAY.
//    Map status ke Bahasa Indonesia:
//      "present" → "Hadir"
//      "late"    → "Telat"
//      "absent"  → "Absen"
//      "leave"   → "Cuti"
//    Kalau tidak ketemu → "-"
//
// 2. renderEmployeeTable(employees) → string HTML
//
//    Bikin tabel HTML dengan kolom:
//    No | Nama | Departemen | Jabatan | Status Hari Ini
//
//    - No = nomor urut (1, 2, 3...), BUKAN employee ID
//    - Nama departemen dicari dari array departments
//    - Status = panggil getTodayStatus()
//    - Karyawan non-aktif (isActive: false) → class "inactive" di <tr>
//    - Kalau array kosong → pesan "Tidak ada karyawan"
//
// 3. renderApp() → string HTML halaman lengkap
//
//    Judul "👥 Daftar Karyawan", info tanggal, dan tabel.
//    Panggil renderEmployeeTable() di dalamnya.
//
// CONTOH:
//   ┌─────────────────────────────────────────────┐
//   │ 👥 Daftar Karyawan                          │
//   │ Status kehadiran: 15 Januari 2024           │
//   │                                             │
//   │ No │ Nama      │ Dept   │ Status            │
//   │ 1  │ Sari Dewi │ HR     │ Hadir             │
//   │ 2  │ Budi      │ HR     │ Telat             │
//   └─────────────────────────────────────────────┘
// ═══════════════════════════════════════════════════════════

function getTodayStatus(employeeId: number): string {
  return "-";
}

function formatDate(dateStr: string): string {
  return dateStr;
}

function renderEmployeeTable(employees: Employee[]): string {
  if (employees.length === 0) return "<p>Tidak ada karyawan</p>";
  return "<table><tr><th>No</th><th>Nama</th><th>Departemen</th><th>Jabatan</th><th>Status</th></tr></table>";
}

export function renderApp(): string {
  return `<!DOCTYPE html>
<html>
<head><title>Daftar Karyawan</title></head>
<body>
  <h1>👥 Daftar Karyawan</h1>
  <p>Status kehadiran: ${formatDate(TODAY)}</p>
  <div id="employee-list">
    ${renderEmployeeTable(employees)}
  </div>
</body>
</html>`;
}

// ═══════════════════════════════════════════════════════════
// PERTANYAAN WAJIB — jawab di komentar bawah:
// ═══════════════════════════════════════════════════════════
//
// Q1: Data di store bisa inconsistent — misalnya attendance
//     punya employeeId yang tidak ada di tabel employees. Waktu
//     render tabel, apa yang terjadi? Gimana cara handle-nya?
//     Dan gimana cara NYEGAH biar data tetap konsisten?
//
// Q2: Sekarang TODAY di-hardcode "2024-01-15". Di production
//     harus real-time. TAPI store cuma punya data Jan 2024.
//     Gimana desainnya biar kode tetap jalan di production?
//
// Q3: Karyawan non-aktif (isActive: false) — lebih baik
//     ditampilkan atau disembunyikan? Argumen masing-masing?
// ═══════════════════════════════════════════════════════════

// JAWABAN Q1:
// Kalau attendance punya employeeId yang tidak ada di employees,
// saat render tabel nama karyawan tidak bisa ditemukan sehingga
// bisa muncul "Unknown" atau bahkan error kalau tidak dicek.
//
// Cara handle di frontend adalah cek dulu apakah data employee
// ditemukan. Kalau tidak, tampilkan placeholder seperti "Karyawan tidak ditemukan".
//
// Supaya tidak terjadi, backend harus melakukan validasi saat
// membuat data attendance. Selain itu, kalau memakai database,
// gunakan foreign key agar employeeId yang tidak valid tidak bisa disimpan.

// JAWABAN Q2:
// Saya akan menggunakan tanggal saat ini sebagai default, misalnya dengan new Date().
// Tetapi untuk kebutuhan testing, tanggal bisa dibuat sebagai parameter atau menggunakan
// konfigurasi sehingga test tetap bisa memakai data Januari 2024 tanpa mengubah kode utama.

// JAWABAN Q3:
// Menurut saya tergantung kebutuhan halaman.
// Kalau halaman untuk absensi harian atau operasional,
// karyawan non-aktif sebaiknya disembunyikan agar daftar lebih rapi.
// Tetapi untuk laporan atau riwayat, tetap ditampilkan supaya data lama masih bisa dilihat dan tidak menghilangkan histori.

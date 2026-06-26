// ============================================================
// SOAL 8 (Frontend) — "Profil Karyawan & Riwayat Absensi"
// ============================================================
//
// 🎯 GAMBARAN:
// Karyawan mau lihat profil diri sendiri dan riwayat absensi
// pribadi. Halaman ini gabungin data dari employees,
// attendances, dan leaves.
//
// ============================================================

import { employees, attendances, leaves, departments, users } from "../shared/store";
import type { Employee, Attendance, Leave } from "../shared/types";

// ═══════════════════════════════════════════════════════════
// TUGAS KAMU:
// ═══════════════════════════════════════════════════════════
//
// 1. getEmployeeProfile(employeeId) → object | null
//
//    Cari employee berdasarkan ID. Kalau ketemu, gabung
//    dengan nama departemen. Kalau tidak → return null.
//
// 2. getEmployeeAttendance(employeeId) → Attendance[]
//
//    Ambil semua absensi milik employee tersebut.
//    Urutkan dari tanggal terbaru. Return 5 terakhir.
//
// 3. getEmployeeLeaves(employeeId) → Leave[]
//
//    Ambil semua cuti employee tersebut.
//    Urutkan dari createdAt terbaru.
//
// 4. renderProfilePage(employeeId) → string HTML
//
//    Kalau karyawan tidak ditemukan → "Karyawan tidak ditemukan"
//
//    Kalau ditemukan, tampilkan:
//
//    a. Info karyawan: nama, email, jabatan, departemen
//    b. Statistik: total hadir, telat, absen, cuti
//       (hitung dari SEMUA attendance, bukan 5 terakhir)
//    c. Tabel riwayat absensi (5 terakhir)
//    d. Tabel daftar cuti
//
// 5. getAuthHeaders(token) → object
//
//    Return header untuk request ke backend
// ═══════════════════════════════════════════════════════════

interface EmployeeWithDept extends Employee {
  departmentName: string;
}

function getEmployeeProfile(employeeId: number): EmployeeWithDept | null {
  return null;
}

function getEmployeeAttendance(employeeId: number): Attendance[] {
  return [];
}

function getEmployeeLeaves(employeeId: number): Leave[] {
  return [];
}

export function renderProfilePage(employeeId: number): string {
  return `<div>
    <h2>Profil Karyawan</h2>
    <p>Employee ID: ${employeeId}</p>
    <p>Belum diimplementasi</p>
  </div>`;
}

export function getAuthHeaders(token: string): Record<string, string> {
 return {
    Authorization: `Bearer ${token}`,
    "X-Auth-Token": token,
  };
}

// ═══════════════════════════════════════════════════════════
// PERTANYAAN WAJIB — jawab di komentar bawah:
// ═══════════════════════════════════════════════════════════
//
// Q1: renderProfilePage manggil 3 fungsi sekaligus:
//     getEmployeeProfile, getEmployeeAttendance, getEmployeeLeaves.
//     Masing-masing looping data sendiri-sendiri. Untuk halaman
//     yang cuma butuh data 1 orang, apa pemborosan yang terjadi?
//     Desain ulang biar lebih efisien.
//
// Q2: Statistik kehadiran dihitung dengan looping SEMUA
//     attendance. Makin banyak data, makin lambat render.
//     Apa alternatif selain hitung ulang setiap kali render?
//     Mana yang lebih cocok untuk aplikasi web seperti ini?
//
// Q3: Tulis kode yang melakukan join antara employee dan
//     department di TypeScript untuk mencari nama departemen
//     dari departmentId. Usahakan efisien untuk banyak data.
// ═══════════════════════════════════════════════════════════

// JAWABAN Q1:
// [Tulis di sini]

// JAWABAN Q2:
// [Tulis di sini]

// JAWABAN Q3:
// [Tulis di sini]

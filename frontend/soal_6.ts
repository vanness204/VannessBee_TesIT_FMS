// ============================================================
// SOAL 6 (Frontend) — "Form Pengajuan Cuti"
// ============================================================
//
// 🎯 GAMBARAN:
// Karyawan mau ngajuin cuti lewat form. Kamu bikin form
// dengan validasi di sisi client (browser), sebelum data
// dikirim ke API.
//
// ============================================================

import type { LeaveType } from "../shared/types";

// ═══════════════════════════════════════════════════════════
// TUGAS KAMU:
// ═══════════════════════════════════════════════════════════
//
// 1. validateLeaveForm(data) → { valid, errors }
//
//    Validasi:
//    - leaveType: wajib dipilih
//    - startDate: wajib diisi
//    - endDate: wajib diisi, harus >= startDate
//    - reason: wajib, minimal 10 karakter (setelah trim)
//
//    Kalau semua lolos → { valid: true, errors: {} }
//    Kalau ada yang gagal → { valid: false, errors: { field: "pesan" } }
//
// 2. renderLeaveForm() → string HTML
//
//    Field:
//    - Dropdown tipe cuti (Sakit / Pribadi / Tahunan)
//    - Input tanggal mulai
//    - Input tanggal selesai
//    - Textarea alasan
//    - Tombol submit
//
// 3. calculateLeaveDays(startDate, endDate) → number
//
//    Hitung jumlah hari cuti (inklusif).
//    Contoh: 2024-02-01 sampai 2024-02-03 = 3 hari
//
// 4. renderSuccessMessage(leaveType, days) → string HTML
//
//    Contoh: "✅ Cuti Sakit (3 hari) berhasil diajukan!"
// ═══════════════════════════════════════════════════════════

interface LeaveFormData {
  leaveType: LeaveType | null;
  startDate: string;
  endDate: string;
  reason: string;
}

interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

function validateLeaveForm(data: LeaveFormData): ValidationResult {
  return { valid: false, errors: { leaveType: "Pilih tipe cuti" } };
}

export function renderLeaveForm(): string {
  return `<form><p>Form cuti belum diimplementasi</p></form>`;
}

function calculateLeaveDays(startDate: string, endDate: string): number {
  return 0;
}

function renderSuccessMessage(leaveType: string, days: number): string {
  return `<div class="success">✅ Cuti berhasil diajukan!</div>`;
}

// ═══════════════════════════════════════════════════════════
// PERTANYAAN WAJIB — jawab di komentar bawah:
// ═══════════════════════════════════════════════════════════
//
// Q1: Validasi dikerjakan di CLIENT (browser) dan juga di
//     SERVER (soal 2). Apakah ini duplikasi yang sia-sia?
//
// Q2: calculateLeaveDays hitung SEMUA hari (termasuk Sabtu-
//     Minggu). Ada yg bilang harus hitung hari kerja aja.
//     Mana yang benar? Jelaskan.
//
// Q3: Form ngirim data ke API. Nama field di form mungkin
//     beda sama yang diharapkan API. Siapa yang harus
//     menyesuaikan? Frontend atau backend?
// ═══════════════════════════════════════════════════════════

// JAWABAN Q1:
// [Tulis di sini]

// JAWABAN Q2:
// [Tulis di sini]

// JAWABAN Q3:
// [Tulis di sini]

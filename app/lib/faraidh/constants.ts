/**
 * @fileoverview Faraidh Constants — Konstanta bernama untuk menggantikan magic numbers
 * @module faraidh/constants
 * @version 2.0.0
 * @author Warisanq
 */

import Fraction from 'fraction.js';

// =============================================================
// BAGIAN AKDARIYAH (total penyebut = 27)
// =============================================================

export const AKDARIYAH_SUAMI   = new Fraction(9, 27);
export const AKDARIYAH_IBU     = new Fraction(6, 27);
export const AKDARIYAH_KAKEK   = new Fraction(8, 27);
export const AKDARIYAH_SAUDARI = new Fraction(4, 27);

// =============================================================
// NILAI PECAHAN STANDAR (Fraction — exact rational arithmetic)
// =============================================================

/**
 * Objek Fraction untuk pecahan faraidh yang umum digunakan.
 * Menggunakan fraction.js agar aritmatika pecahan tetap eksak
 * (tidak ada floating-point error).
 *
 * @constant {Object} PECAHAN
 */
export const PECAHAN = {
    SETENGAH:      new Fraction(1, 2),
    SEPEREMPAT:    new Fraction(1, 4),
    SEPERDELAPAN:  new Fraction(1, 8),
    SEPERTIGA:     new Fraction(1, 3),
    SEPERENAM:     new Fraction(1, 6),
    DUA_PERTIGA:   new Fraction(2, 3),
    TIGA_PEREMPAT: new Fraction(3, 4),
} as const;

/**
 * Label string untuk setiap pecahan — digunakan di output.
 * Key sekarang adalah string "n/d" karena Fraction tidak bisa dijadikan key number.
 *
 * @constant {Object} LABEL_PECAHAN
 */
export const LABEL_PECAHAN: Record<string, string> = {
    '1/2': '1/2',
    '1/4': '1/4',
    '1/8': '1/8',
    '1/3': '1/3',
    '1/6': '1/6',
    '2/3': '2/3',
    '3/4': '3/4',
};

/** Singleton Fraction(1) dan Fraction(0) untuk perbandingan efisien */
export const F_SATU  = new Fraction(1);
export const F_NOL   = new Fraction(0);
export const F_TIGA  = new Fraction(3);

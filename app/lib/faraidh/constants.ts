/**
 * @fileoverview Faraidh Constants — Konstanta bernama untuk menggantikan magic numbers
 * @module faraidh/constants
 * @version 2.0.0
 * @author Warisanq
 */

/** 
 * Toleransi perbandingan floating-point 
 * @constant {number} EPSILON
 */
export const EPSILON = 0.0001;

// =============================================================
// BAGIAN AKDARIYAH (total penyebut = 27)
// =============================================================

export const AKDARIYAH_SUAMI    = 9 / 27; // 1/3
export const AKDARIYAH_IBU      = 6 / 27; // 2/9
export const AKDARIYAH_KAKEK    = 8 / 27;
export const AKDARIYAH_SAUDARI  = 4 / 27;

// =============================================================
// NILAI PECAHAN STANDAR
// =============================================================

/** 
 * Nilai numerik pecahan faraidh yang umum digunakan 
 * 
 * @constant {Object} PECAHAN
 * @property {number} SETENGAH - 1/2
 * @property {number} SEPEREMPAT - 1/4
 * @property {number} SEPERDELAPAN - 1/8
 * @property {number} SEPERTIGA - 1/3
 * @property {number} SEPERENAM - 1/6
 * @property {number} DUA_PERTIGA - 2/3
 * @property {number} TIGA_PEREMPAT - 3/4
 */
export const PECAHAN = {
    SETENGAH:     1 / 2,
    SEPEREMPAT:   1 / 4,
    SEPERDELAPAN: 1 / 8,
    SEPERTIGA:    1 / 3,
    SEPERENAM:    1 / 6,
    DUA_PERTIGA:  2 / 3,
    TIGA_PEREMPAT: 3 / 4,
} as const;

/** 
 * Label string untuk setiap nilai pecahan — digunakan di output 
 * 
 * @constant {Object} LABEL_PECAHAN
 */
export const LABEL_PECAHAN: Record<number, string> = {
    [PECAHAN.SETENGAH]:     '1/2',
    [PECAHAN.SEPEREMPAT]:   '1/4',
    [PECAHAN.SEPERDELAPAN]: '1/8',
    [PECAHAN.SEPERTIGA]:    '1/3',
    [PECAHAN.SEPERENAM]:    '1/6',
    [PECAHAN.DUA_PERTIGA]:  '2/3',
    [PECAHAN.TIGA_PEREMPAT]: '3/4',
};

// =============================================================
// PETA FORMAT PECAHAN (digunakan FaraidhFormatter untuk desimal arbitrer)
// =============================================================

/** 
 * Peta desimal → string pecahan untuk pembulatan tampilan 
 * 
 * @constant {Object} PECAHAN_MAP
 */
export const PECAHAN_MAP: Record<string, string> = {
    '0.5':        LABEL_PECAHAN[PECAHAN.SETENGAH],
    '0.25':       LABEL_PECAHAN[PECAHAN.SEPEREMPAT],
    '0.125':      LABEL_PECAHAN[PECAHAN.SEPERDELAPAN],
    '0.333333':   LABEL_PECAHAN[PECAHAN.SEPERTIGA],
    '0.166667':   LABEL_PECAHAN[PECAHAN.SEPERENAM],
    '0.666667':   LABEL_PECAHAN[PECAHAN.DUA_PERTIGA],
    '0.75':       LABEL_PECAHAN[PECAHAN.TIGA_PEREMPAT],
};

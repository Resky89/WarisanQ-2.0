/**
 * Template PDF laporan pembagian warisan (Faraidh)
 * menggunakan @react-pdf/renderer.
 *
 * Komponen ini HANYA berjalan di server-side (Node.js) — tidak boleh
 * di-import dari Client Component.
 *
 * @module LaporanPdf
 */

import React from 'react';
import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
} from '@react-pdf/renderer';
import type { HasilPerhitungan } from '@/app/lib/faraidh/types';

// ----------------------------------------------------------------
// Palet warna — sesuai brand WarisanQ
// ----------------------------------------------------------------
const HIJAU = '#1E4632';
const EMAS  = '#C5A059';
const ABU   = '#6B7280';
const PUTIH = '#FFFFFF';
const KREM  = '#F7F6F0';
const BORDER = '#E5E7EB';

// ----------------------------------------------------------------
// Gaya (StyleSheet)
// ----------------------------------------------------------------
const styles = StyleSheet.create({
    page: {
        backgroundColor: PUTIH,
        paddingTop:    40,
        paddingBottom: 50,
        paddingHorizontal: 40,
        fontFamily: 'Helvetica',
        fontSize: 9,
        color: '#111827',
    },

    // --- Header ---
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
        paddingBottom: 14,
        borderBottomWidth: 2,
        borderBottomColor: EMAS,
    },
    brandName: {
        fontSize: 20,
        fontFamily: 'Helvetica-Bold',
        color: HIJAU,
        letterSpacing: 0.5,
    },
    tagline: {
        fontSize: 8,
        color: ABU,
        marginTop: 2,
    },
    headerRight: {
        alignItems: 'flex-end',
    },
    docTitle: {
        fontSize: 11,
        fontFamily: 'Helvetica-Bold',
        color: HIJAU,
    },
    docDate: {
        fontSize: 8,
        color: ABU,
        marginTop: 2,
    },
    mazhab: {
        fontSize: 8,
        color: EMAS,
        fontFamily: 'Helvetica-Bold',
        marginTop: 4,
    },

    // --- Badge kasus khusus ---
    badgeRow: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    badge: {
        backgroundColor: EMAS,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    badgeText: {
        color: PUTIH,
        fontFamily: 'Helvetica-Bold',
        fontSize: 8,
        textTransform: 'uppercase',
    },

    // --- Ringkasan Harta ---
    section: {
        marginBottom: 14,
    },
    sectionTitle: {
        fontSize: 10,
        fontFamily: 'Helvetica-Bold',
        color: HIJAU,
        marginBottom: 6,
        paddingBottom: 3,
        borderBottomWidth: 1,
        borderBottomColor: BORDER,
    },
    hartaBox: {
        backgroundColor: HIJAU,
        borderRadius: 6,
        padding: 12,
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    hartaBersihLabel: {
        color: EMAS,
        fontFamily: 'Helvetica-Bold',
        fontSize: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    hartaBersihNominal: {
        color: PUTIH,
        fontFamily: 'Helvetica-Bold',
        fontSize: 16,
        marginTop: 3,
    },
    hartaGrid: {
        flexDirection: 'row',
        gap: 6,
    },
    hartaItem: {
        flex: 1,
        backgroundColor: KREM,
        borderRadius: 4,
        padding: 7,
    },
    hartaItemLabel: {
        fontSize: 7,
        color: ABU,
        fontFamily: 'Helvetica-Bold',
        textTransform: 'uppercase',
        marginBottom: 2,
    },
    hartaItemValue: {
        fontSize: 8,
        fontFamily: 'Helvetica-Bold',
        color: HIJAU,
    },

    // --- Tabel ---
    table: {
        width: '100%',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: HIJAU,
        borderRadius: 4,
        marginBottom: 1,
    },
    tableRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: BORDER,
        minHeight: 24,
        alignItems: 'center',
    },
    tableRowAlt: {
        backgroundColor: '#F9FAFB',
    },

    // Kolom tabel — lebar masing-masing
    colNama:    { flex: 3, paddingHorizontal: 7, paddingVertical: 5 },
    colJenis:   { flex: 2.2, paddingHorizontal: 5, paddingVertical: 5 },
    colPecahan: { flex: 1.2, paddingHorizontal: 5, paddingVertical: 5, textAlign: 'center' },
    colJml:     { width: 36, paddingHorizontal: 5, paddingVertical: 5, textAlign: 'center' },
    colTotal:   { flex: 2, paddingHorizontal: 5, paddingVertical: 5, textAlign: 'right' },
    colPerOrg:  { flex: 2, paddingHorizontal: 7, paddingVertical: 5, textAlign: 'right' },

    thText: {
        color: PUTIH,
        fontFamily: 'Helvetica-Bold',
        fontSize: 7.5,
        textTransform: 'uppercase',
    },
    tdText: {
        fontSize: 8,
        color: '#111827',
    },
    tdBold: {
        fontSize: 8,
        fontFamily: 'Helvetica-Bold',
        color: HIJAU,
    },
    tdEmas: {
        fontSize: 8,
        fontFamily: 'Helvetica-Bold',
        color: EMAS,
    },
    tdMuted: {
        fontSize: 7.5,
        color: ABU,
    },

    // --- Ringkasan Total ---
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 4,
        paddingHorizontal: 7,
    },
    summaryLabel: {
        fontSize: 8.5,
        color: ABU,
    },
    summaryValue: {
        fontSize: 8.5,
        fontFamily: 'Helvetica-Bold',
        color: HIJAU,
    },
    summaryTotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 6,
        paddingHorizontal: 7,
        backgroundColor: HIJAU,
        borderRadius: 4,
        marginTop: 2,
    },
    summaryTotalLabel: {
        fontSize: 9,
        color: EMAS,
        fontFamily: 'Helvetica-Bold',
    },
    summaryTotalValue: {
        fontSize: 9,
        color: PUTIH,
        fontFamily: 'Helvetica-Bold',
    },

    // --- Keterangan kasus khusus ---
    kasusBox: {
        backgroundColor: '#FFFBEB',
        borderLeftWidth: 3,
        borderLeftColor: EMAS,
        borderRadius: 4,
        padding: 9,
        marginTop: 12,
        marginBottom: 6,
    },
    kasusTitle: {
        fontFamily: 'Helvetica-Bold',
        color: HIJAU,
        fontSize: 9,
        marginBottom: 4,
    },
    kasusText: {
        fontSize: 8,
        color: '#374151',
        lineHeight: 1.5,
    },

    // --- Footer ---
    footer: {
        position: 'absolute',
        bottom: 25,
        left: 40,
        right: 40,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: BORDER,
    },
    footerLeft: {
        fontSize: 7,
        color: ABU,
    },
    footerRight: {
        fontSize: 7,
        color: ABU,
    },
    pageNumber: {
        fontSize: 7,
        color: ABU,
    },
});

// ----------------------------------------------------------------
// Helper: format rupiah (server-safe tanpa Intl dari browser)
// ----------------------------------------------------------------
function formatRp(value: number): string {
    return 'Rp ' + Math.round(value).toLocaleString('id-ID');
}

// ----------------------------------------------------------------
// Komponen utama
// ----------------------------------------------------------------
interface LaporanPdfProps {
    hasil: HasilPerhitungan;
    tanggal?: string;
}

export function LaporanPdf({ hasil, tanggal }: LaporanPdfProps) {
    const { harta, distribusi, ringkasan } = hasil;
    const tgl = tanggal ?? new Date().toLocaleDateString('id-ID', {
        day: '2-digit', month: 'long', year: 'numeric',
    });

    const kasusKhususLabel = distribusi.kasusKhusus === 'aul'
        ? 'Kasus Aul'
        : distribusi.kasusKhusus === 'radd'
            ? 'Kasus Radd'
            : null;

    return (
        <Document
            title="Laporan Pembagian Faraidh — WarisanQ"
            author="WarisanQ"
            subject="Laporan Pembagian Warisan Islam (Faraidh)"
            creator="WarisanQ App"
            producer="@react-pdf/renderer"
        >
            <Page size="A4" style={styles.page}>

                {/* ── HEADER ─────────────────────────────────── */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.brandName}>WarisanQ</Text>
                        <Text style={styles.tagline}>
                            Kalkulator Pembagian Harta Warisan Islam
                        </Text>
                    </View>
                    <View style={styles.headerRight}>
                        <Text style={styles.docTitle}>LAPORAN PEMBAGIAN FARAIDH</Text>
                        <Text style={styles.docDate}>Tanggal: {tgl}</Text>
                        <Text style={styles.mazhab}>Mazhab Syafi'i</Text>
                    </View>
                </View>

                {/* ── BADGE KASUS KHUSUS ──────────────────────── */}
                {kasusKhususLabel && (
                    <View style={styles.badgeRow}>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{kasusKhususLabel}</Text>
                        </View>
                    </View>
                )}

                {/* ── RINGKASAN HARTA ─────────────────────────── */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Ringkasan Harta Peninggalan</Text>

                    <View style={styles.hartaBox}>
                        <View>
                            <Text style={styles.hartaBersihLabel}>Harta Bersih Siap Dibagi (Al-Irst)</Text>
                            <Text style={styles.hartaBersihNominal}>
                                {formatRp(harta.hartaBersih)}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.hartaGrid}>
                        {[
                            { label: 'Total Harta',     value: harta.totalHarta },
                            { label: 'Hutang',           value: harta.hutang },
                            { label: 'Biaya Pemakaman', value: harta.biayaPemakaman },
                            { label: 'Wasiat',           value: harta.wasiat },
                        ].map(item => (
                            <View key={item.label} style={styles.hartaItem}>
                                <Text style={styles.hartaItemLabel}>{item.label}</Text>
                                <Text style={styles.hartaItemValue}>{formatRp(item.value)}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* ── TABEL PEMBAGIAN ─────────────────────────── */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Daftar Pembagian Ahli Waris</Text>

                    <View style={styles.table}>
                        {/* Header tabel */}
                        <View style={styles.tableHeader}>
                            <View style={styles.colNama}>
                                <Text style={styles.thText}>Ahli Waris</Text>
                            </View>
                            <View style={styles.colJenis}>
                                <Text style={styles.thText}>Jenis</Text>
                            </View>
                            <View style={styles.colPecahan}>
                                <Text style={styles.thText}>Porsi</Text>
                            </View>
                            <View style={styles.colJml}>
                                <Text style={styles.thText}>Org</Text>
                            </View>
                            <View style={styles.colTotal}>
                                <Text style={styles.thText}>Total Kelompok</Text>
                            </View>
                            <View style={styles.colPerOrg}>
                                <Text style={styles.thText}>Per Orang</Text>
                            </View>
                        </View>

                        {/* Baris data */}
                        {distribusi.penerima.map((waris, idx) => (
                            <View
                                key={idx}
                                style={[styles.tableRow, idx % 2 === 1 ? styles.tableRowAlt : {}]}
                            >
                                <View style={styles.colNama}>
                                    <Text style={styles.tdBold}>{waris.nama}</Text>
                                    {waris.keterangan && (
                                        <Text style={styles.tdMuted}>{waris.keterangan}</Text>
                                    )}
                                </View>
                                <View style={styles.colJenis}>
                                    <Text style={styles.tdMuted}>
                                        {waris.jenis === 'Asabah (العصبة)' ? 'Asabah' : 'Ashabul Furudh'}
                                    </Text>
                                </View>
                                <View style={styles.colPecahan}>
                                    <Text style={[styles.tdBold, { textAlign: 'center' }]}>
                                        {waris.stringPecahan ?? '—'}
                                    </Text>
                                </View>
                                <View style={styles.colJml}>
                                    <Text style={[styles.tdText, { textAlign: 'center' }]}>
                                        {waris.jumlahOrang}
                                    </Text>
                                </View>
                                <View style={styles.colTotal}>
                                    <Text style={[styles.tdBold, { textAlign: 'right' }]}>
                                        {waris.totalBagianTerformat}
                                    </Text>
                                </View>
                                <View style={styles.colPerOrg}>
                                    <Text style={[styles.tdEmas, { textAlign: 'right' }]}>
                                        {waris.bagianPerOrangTerformat}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* ── RINGKASAN TOTAL ─────────────────────────── */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Ringkasan Total</Text>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Total Ashabul Furudh (Faraidh)</Text>
                        <Text style={styles.summaryValue}>{ringkasan.totalFaraidhTerformat}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Total Asabah</Text>
                        <Text style={styles.summaryValue}>{ringkasan.totalAshobahTerformat}</Text>
                    </View>
                    {ringkasan.tersisa > 0 && (
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Sisa (tidak terdistribusi)</Text>
                            <Text style={styles.summaryValue}>{ringkasan.tersisaTerformat}</Text>
                        </View>
                    )}
                    <View style={styles.summaryTotal}>
                        <Text style={styles.summaryTotalLabel}>TOTAL TERDISTRIBUSI</Text>
                        <Text style={styles.summaryTotalValue}>
                            {ringkasan.totalTerdistribusiTerformat}
                        </Text>
                    </View>
                </View>

                {/* ── KETERANGAN KASUS KHUSUS ─────────────────── */}
                {distribusi.kasusKhusus && (
                    <View style={styles.kasusBox}>
                        <Text style={styles.kasusTitle}>
                            Catatan Kasus Khusus:{' '}
                            {distribusi.kasusKhusus === 'aul' ? 'Aul' : 'Radd'}
                        </Text>
                        {distribusi.kasusKhusus === 'aul' ? (
                            <Text style={styles.kasusText}>
                                Total porsi pecahan ahli waris melebihi harta peninggalan. Pembagian disesuaikan
                                menggunakan metode Aul: pembilang porsi disatukan dan disesuaikan
                                secara proporsional agar semua ahli waris mendapatkan haknya secara
                                adil sesuai mazhab Syafi'i.
                            </Text>
                        ) : (
                            <Text style={styles.kasusText}>
                                Terdapat sisa harta waris karena tidak ada ahli waris asabah.
                                Sisa tersebut dikembalikan secara proporsional kepada ahli waris
                                yang berhak (selain suami/istri) menggunakan metode Radd sesuai
                                pendapat mazhab Syafi'i.
                            </Text>
                        )}
                    </View>
                )}

                {/* ── FOOTER ─────────────────────────────────── */}
                <View style={styles.footer} fixed>
                    <Text style={styles.footerLeft}>
                        WarisanQ • Kalkulator Faraidh Mazhab Syafi'i
                    </Text>
                    <Text style={styles.footerRight}>
                        Dokumen ini bersifat informatif. Konsultasikan dengan ahli fiqh untuk kepastian hukum.
                    </Text>
                </View>

            </Page>
        </Document>
    );
}

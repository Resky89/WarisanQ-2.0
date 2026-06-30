import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Nama, email, dan pesan wajib diisi.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Layanan email belum dikonfigurasi (RESEND_API_KEY tidak ditemukan).' },
        { status: 500 }
      );
    }

    // Menginisialisasi Resend secara dinamis di dalam request handler untuk mencegah error saat build time
    const resend = new Resend(apiKey);

    // Mengirim email menggunakan Resend SDK.
    const data = await resend.emails.send({
      from: 'Hubungi Kami <support@warisanq.web.id>',
      to: 'support@warisanq.web.id', // Email tujuan tempat Anda menerima pesan
      subject: subject ? `Kontak: ${subject}` : `Pesan Baru dari ${name}`,
      replyTo: email, // Klik 'Reply' di inbox Anda akan langsung membalas ke email pengirim
      html: `
        <div style="font-family: sans-serif; padding: 24px; color: #1E4632; background-color: #F7F6F0; border-radius: 16px;">
          <h2 style="color: #1E4632; margin-top: 0;">Pesan Baru dari Formulir Kontak</h2>
          <hr style="border: none; border-top: 1px solid rgba(30, 70, 50, 0.1); margin-bottom: 20px;" />
          <p style="margin: 8px 0;"><strong>Nama Pengirim:</strong> ${name}</p>
          <p style="margin: 8px 0;"><strong>Email Pengirim:</strong> ${email}</p>
          <p style="margin: 8px 0;"><strong>Subjek:</strong> ${subject || '-'}</p>
          
          <h3 style="margin-top: 24px; color: #1E4632;">Isi Pesan:</h3>
          <div style="background-color: #ffffff; padding: 20px; border-radius: 12px; border: 1px solid rgba(30, 70, 50, 0.1); line-height: 1.6; white-space: pre-wrap;">${message}</div>
          
          <p style="font-size: 11px; color: #826938; margin-top: 30px; text-align: center;">
            ۞ Dikirim melalui formulir kontak resmi WarisanQ ۞
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Gagal mengirim email.' },
      { status: 500 }
    );
  }
}

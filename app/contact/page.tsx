'use client';

import React, { useState } from 'react';
import { Mail, Send, MessageSquare, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-16 px-6">
      {/* Header */}
      <div className="flex flex-col gap-3 mb-12 text-center md:text-left">
        <span className="text-[#C5A059] text-xs md:text-sm font-extrabold uppercase tracking-widest">
          Hubungi Kami
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Kami Senang Mendengar Dari Anda
        </h1>
        <p className="text-zinc-500 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
          Punya saran untuk perbaikan kalkulator waris, pertanyaan fiqh, atau kendala teknis? Hubungi tim pengembang kami langsung.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Info Column (Left) */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="bg-[#1E4632] text-[#F7F6F0] p-6 rounded-2xl flex flex-col gap-5 border border-[#C5A059]/20 shadow-sm relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-10 pointer-events-none">
              <MessageSquare className="h-40 w-40" />
            </div>

            <div className="relative z-10 flex flex-col gap-2">
              <h3 className="font-extrabold text-lg text-[#C5A059]">Saluran Komunikasi Resmi</h3>
              <p className="text-xs text-[#E8E4D0] font-medium leading-relaxed">
                Kami berkomitmen merespons masukan Anda demi peningkatan kualitas perhitungan waris syariah di Indonesia.
              </p>
            </div>

            <div className="relative z-10 flex flex-col gap-4">
              <a
                href="mailto:support@warisanq.com"
                className="flex items-center gap-3.5 p-3 rounded-xl bg-[#F7F6F0]/5 hover:bg-[#F7F6F0]/10 transition-colors border border-[#F7F6F0]/10"
              >
                <div className="p-2 rounded-lg bg-[#C5A059]/20 text-[#C5A059]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#C5A059] tracking-wider">Email Dukungan</p>
                  <p className="text-xs font-bold text-white">support@warisanq.com</p>
                </div>
              </a>

              <a
                href="https://github.com/Resky89/WarisanQ-2.0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3 rounded-xl bg-[#F7F6F0]/5 hover:bg-[#F7F6F0]/10 transition-colors border border-[#F7F6F0]/10"
              >
                <div className="p-2 rounded-lg bg-[#C5A059]/20 text-[#C5A059]">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#C5A059] tracking-wider">Pelaporan Bug & Kode</p>
                  <p className="text-xs font-bold text-white">GitHub Repository</p>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Notice Card */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-5 flex gap-3 text-amber-800">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-xs md:text-sm text-[#1B2921]">Peringatan Keamanan</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium mt-1">
                Jangan pernah membagikan kata sandi akun, data pribadi sensitif, atau nomor rekening bank dalam formulir kontak atau email. Tim kami tidak akan pernah menanyakan informasi tersebut.
              </p>
            </div>
          </div>
        </div>

        {/* Form Column (Right) */}
        <div className="md:col-span-7 bg-white border border-[#1E4632]/10 rounded-3xl p-6 md:p-8 shadow-xs">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center gap-4">
              <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-600">
                <CheckCircle2 className="h-12 w-12 animate-bounce" />
              </div>
              <div className="flex flex-col gap-1 max-w-sm">
                <h3 className="font-extrabold text-xl text-[#1E4632]">Pesan Terkirim!</h3>
                <p className="text-zinc-500 text-xs md:text-sm font-medium leading-relaxed">
                  Terima kasih telah menghubungi kami. Kami akan memeriksa pesan Anda dan membalas melalui email secepatnya.
                </p>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 inline-flex items-center justify-center font-bold rounded-xl border border-[#1E4632]/20 text-[#1E4632] hover:bg-[#1E4632]/5 text-xs px-5 py-2.5 transition-all duration-200 cursor-pointer"
              >
                Kirim Pesan Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h3 className="font-extrabold text-lg text-[#1E4632] mb-1">Kirim Umpan Balik</h3>
              
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-[10px] uppercase font-bold text-[#1E4632] tracking-wider px-1">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap Anda"
                  className="w-full bg-[#F7F6F0]/40 border border-[#1E4632]/10 hover:border-[#1E4632]/35 focus:border-[#C5A059] focus:bg-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all font-medium text-[#1B2921]"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-[10px] uppercase font-bold text-[#1E4632] tracking-wider px-1">
                  Alamat Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="contoh@email.com"
                  className="w-full bg-[#F7F6F0]/40 border border-[#1E4632]/10 hover:border-[#1E4632]/35 focus:border-[#C5A059] focus:bg-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all font-medium text-[#1B2921]"
                />
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-[10px] uppercase font-bold text-[#1E4632] tracking-wider px-1">
                  Subjek
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Saran, Laporan Bug, Tanya Fiqh"
                  className="w-full bg-[#F7F6F0]/40 border border-[#1E4632]/10 hover:border-[#1E4632]/35 focus:border-[#C5A059] focus:bg-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all font-medium text-[#1B2921]"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[10px] uppercase font-bold text-[#1E4632] tracking-wider px-1">
                  Pesan Anda *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Tuliskan masukan atau pesan Anda di sini secara detail..."
                  className="w-full bg-[#F7F6F0]/40 border border-[#1E4632]/10 hover:border-[#1E4632]/35 focus:border-[#C5A059] focus:bg-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all font-medium text-[#1B2921] resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 font-bold rounded-xl bg-[#C5A059] text-[#0F2D1D] hover:bg-[#8B6914] hover:text-white disabled:opacity-50 py-3 transition-all duration-200 text-sm shadow-sm cursor-pointer"
              >
                {loading ? 'Mengirim...' : (
                  <>
                    Kirim Umpan Balik
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

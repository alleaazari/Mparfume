import React, { useState } from 'react';
import { MapPin, Clock, Phone, Calendar, Check, Navigation } from 'lucide-react';

const MEDAN = {
  city: 'Medan',
  country: 'Indonesia',
  address: 'Lau Dendang, Percut Sei Tuan, Deli Serdang, Sumatera Utara',
  district: 'Deli Serdang, Sumatera Utara',
  hours: 'Setiap Hari 10:00–21:00',
  phone: '+62 812-6087-0529',
  whatsapp: '6281260870529',
  lat: 3.6258,
  lng: 98.7384,
};

const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${MEDAN.lng - 0.06},${MEDAN.lat - 0.04},${MEDAN.lng + 0.06},${MEDAN.lat + 0.04}&layer=mapnik&marker=${MEDAN.lat},${MEDAN.lng}`;

const BoutiquesPanel: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="p-5 md:p-10">
      {/* Header */}
      <div className="mb-6">
        <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-2">Lokasi Kami</p>
        <div className="flex items-center gap-3 flex-wrap">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl text-white"
            style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
          >
            Boutique Medan
          </h2>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase bg-orange-500 text-white">
            Grand Opening
          </span>
        </div>
        <p className="text-white/50 text-sm mt-2">
          Kunjungi kami dan rasakan pengalaman parfum mewah secara langsung.
        </p>
      </div>

      {/* Main grid — stacks on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

        {/* LEFT: Map + Info card */}
        <div className="lg:col-span-3 space-y-4">

          {/* Dark OSM Map */}
          <div
            className="relative rounded-2xl overflow-hidden w-full"
            style={{ height: 'min(260px, 55vw)' }}
          >
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              className="border-0 w-full h-full"
              title="Peta Boutique Medan"
              style={{
                filter: 'invert(90%) hue-rotate(180deg) brightness(0.7) saturate(0.5)',
                display: 'block',
              }}
            />
            {/* Ring overlay */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl"
              style={{ boxShadow: 'inset 0 0 0 1px rgba(249,115,22,0.3)' }} />

            {/* Bottom badge */}
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
              <div className="glass-pill px-3 py-1.5 rounded-xl">
                <p className="text-orange-400 text-xs font-semibold">{MEDAN.city}, {MEDAN.country}</p>
              </div>
              <a
                href={`https://www.google.com/maps?q=${MEDAN.lat},${MEDAN.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill px-3 py-1.5 rounded-xl text-xs text-white/70 hover:text-white transition-colors flex items-center gap-1"
              >
                <Navigation size={10} />
                <span className="hidden xs:inline">Navigasi</span>
              </a>
            </div>
          </div>

          {/* Info Card */}
          <div
            className="rounded-2xl p-4 sm:p-5"
            style={{
              background: 'rgba(249,115,22,0.06)',
              border: '1px solid rgba(249,115,22,0.3)',
            }}
          >
            {/* Title row */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={14} className="text-orange-400 flex-shrink-0" />
                  <h3
                    className="text-white text-base sm:text-lg font-semibold"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    Iqbal Parfum — Medan
                  </h3>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-orange-500 text-white flex-shrink-0">
                    New
                  </span>
                </div>
                <p className="text-orange-300/70 text-xs leading-relaxed ml-5">
                  {MEDAN.address}
                </p>
              </div>
            </div>

            {/* Detail rows */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <Clock size={14} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest">Jam Buka</p>
                  <p className="text-white text-sm">{MEDAN.hours}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <Phone size={14} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest">Telepon</p>
                  <a
                    href={`tel:${MEDAN.phone}`}
                    className="text-white text-sm hover:text-orange-400 transition-colors"
                  >
                    {MEDAN.phone}
                  </a>
                </div>
              </div>

              {/* WhatsApp button */}
              <a
                href={`https://wa.me/${MEDAN.whatsapp}?text=Halo%2C%20saya%20ingin%20membuat%20janji%20konsultasi%20parfum%20di%20boutique%20Medan.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #25d366 0%, #128c7e 100%)',
                  boxShadow: '0 4px 16px rgba(37,211,102,0.25)',
                }}
              >
                {/* WhatsApp icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat via WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: Booking Form */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-4 sm:p-5">
          <h3
            className="text-white text-base sm:text-lg mb-1"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Buat Janji Konsultasi
          </h3>
          <p className="text-white/40 text-xs mb-4">
            Reservasi sesi parfum privat di boutique kami.
          </p>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 gap-3">
              <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                <Check size={28} className="text-green-400" />
              </div>
              <p className="text-white text-sm font-medium text-center">Permintaan Diterima!</p>
              <p className="text-white/50 text-xs text-center">
                Tim kami akan menghubungi Anda dalam 24 jam untuk konfirmasi jadwal.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Nama */}
              <div>
                <label className="text-white/40 text-[10px] uppercase tracking-widest block mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-orange-500/50 transition-colors"
                  placeholder="Nama Anda"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-white/40 text-[10px] uppercase tracking-widest block mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-orange-500/50 transition-colors"
                  placeholder="email@anda.com"
                />
              </div>

              {/* No HP */}
              <div>
                <label className="text-white/40 text-[10px] uppercase tracking-widest block mb-1">
                  No. WhatsApp
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-orange-500/50 transition-colors"
                  placeholder="08xx xxxx xxxx"
                />
              </div>

              {/* Lokasi — static, Medan only */}
              <div>
                <label className="text-white/40 text-[10px] uppercase tracking-widest block mb-1">
                  Lokasi Boutique
                </label>
                <div
                  className="w-full rounded-xl px-3 py-2.5 text-sm flex items-center gap-2"
                  style={{
                    background: 'rgba(249,115,22,0.08)',
                    border: '1px solid rgba(249,115,22,0.3)',
                  }}
                >
                  <MapPin size={13} className="text-orange-400 flex-shrink-0" />
                  <span className="text-orange-300 font-medium">Medan, Indonesia</span>
                  <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded bg-orange-500 text-white font-bold uppercase">New</span>
                </div>
              </div>

              {/* Tanggal + Jam */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-white/40 text-[10px] uppercase tracking-widest block mb-1">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/50 transition-colors"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
                <div>
                  <label className="text-white/40 text-[10px] uppercase tracking-widest block mb-1">
                    Jam
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={e => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/50 transition-colors"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>

              {/* Catatan */}
              <div>
                <label className="text-white/40 text-[10px] uppercase tracking-widest block mb-1">
                  Catatan (opsional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-orange-500/50 transition-colors resize-none"
                  placeholder="Preferensi aroma, acara khusus, dll..."
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  boxShadow: '0 4px 20px rgba(249,115,22,0.35)',
                }}
              >
                <Calendar size={14} />
                Buat Janji Sekarang
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BoutiquesPanel;

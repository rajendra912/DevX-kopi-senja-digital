import React from "react";

const Welcome = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-900 text-white relative overflow-hidden">
      {/* Background Image (Gelap biar tulisan terbaca) */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop"
          alt="Coffee Background"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Konten Tengah */}
      <div className="relative z-10 text-center p-6 max-w-md animate-fade-in-up">
        <div className="w-20 h-20 bg-primary-coffee rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-stone-800">
          <span className="text-4xl">☕</span>
        </div>

        <h1 className="text-4xl font-bold mb-2 tracking-wide">Kopi Senja</h1>
        <p className="text-stone-300 mb-8 text-lg">
          Nikmati kopi terbaik, pesan langsung dari mejamu.
        </p>

        <button
          onClick={onStart}
          className="w-full bg-action-green hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
        >
          <span>Pesan Sekarang</span>
          <span>→</span>
        </button>
      </div>

      {/* Footer Kecil */}
      <div className="absolute bottom-6 text-stone-500 text-xs z-10">
        © 2024 Kopi Senja Digital
      </div>
    </div>
  );
};

export default Welcome;

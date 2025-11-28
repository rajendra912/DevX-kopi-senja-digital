/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warna tema khusus Kopi Senja Digital
        "primary-coffee": "#92400e", // Warna Cokelat (Amber-800)
        "secondary-cream": "#f5f5f4", // Warna Krem (Stone-100)
        "action-green": "#22c55e", // Warna Hijau Tombol (Green-500)
      },
    },
  },
  plugins: [],
};

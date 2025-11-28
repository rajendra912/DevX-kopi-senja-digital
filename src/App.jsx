import { useState } from "react";
import menus from "./data/menus.json";
import { useCart } from "./context/CartContext";
import CartList from "./components/CartList";
import Welcome from "./components/Welcome";

function App() {
  const { addToCart, cartItems } = useCart();

  // State halaman
  const [view, setView] = useState("landing");

  // State untuk kategori menu
  const [activeCategory, setActiveCategory] = useState("Semua");

  // --- 1. BARU: State untuk menyimpan kata kunci pencarian ---
  const [keyword, setKeyword] = useState("");

  // --- 2. UPDATE: Logika Filter + Search ---
  // Menu difilter berdasarkan Kategori DAN Kata Kunci Pencarian
  const filteredMenus = menus.filter((menu) => {
    const matchCategory =
      activeCategory === "Semua" || menu.category === activeCategory;
    const matchKeyword = menu.name
      .toLowerCase()
      .includes(keyword.toLowerCase());
    return matchCategory && matchKeyword;
  });

  // Logika Pindah Halaman
  if (view === "landing") {
    return <Welcome onStart={() => setView("home")} />;
  }

  if (view === "cart") {
    return <CartList onBack={() => setView("home")} />;
  }

  return (
    <div className="min-h-screen bg-secondary-cream text-stone-800 font-sans pb-20">
      {/* HEADER */}
      <header className="bg-white p-4 shadow-sm sticky top-0 z-50">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <h1 className="text-xl font-bold text-primary-coffee">
            ☕ Kopi Senja
          </h1>
          <div
            className="relative cursor-pointer"
            onClick={() => setView("cart")}
          >
            <span className="text-2xl">🛒</span>
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems.reduce((total, item) => total + item.qty, 0)}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* KONTEN UTAMA */}
      <main className="max-w-md mx-auto p-4">
        {/* Banner */}
        <div className="mb-6 bg-primary-coffee text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Mau ngopi apa hari ini?</h2>
          <p className="opacity-90">Pesan langsung dari mejamu.</p>
        </div>

        {/* --- 3. BARU: Search Bar (Kotak Pencarian) --- */}
        <div className="mb-4 relative">
          <input
            type="text"
            placeholder="Cari kopi, snack..."
            className="w-full p-3 pl-10 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-primary-coffee outline-none"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          {/* Ikon Kaca Pembesar */}
          <span className="absolute left-3 top-3 text-gray-400">🔍</span>

          {/* Tombol X untuk hapus pencarian (muncul jika ada ketikan) */}
          {keyword && (
            <button
              onClick={() => setKeyword("")}
              className="absolute right-3 top-3 text-gray-400 hover:text-stone-800 font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Kategori */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-2 scrollbar-hide">
          {["Semua", "Kopi", "Non-Kopi", "Snack"].map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full shadow-sm text-sm font-medium whitespace-nowrap transition
                ${
                  activeCategory === cat
                    ? "bg-primary-coffee text-white"
                    : "bg-white text-stone-600 hover:bg-stone-100"
                }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* List Menu */}
        <div className="grid grid-cols-2 gap-4">
          {filteredMenus.length > 0 ? (
            filteredMenus.map((menu) => (
              <div
                key={menu.id}
                className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col"
              >
                <div className="h-32 bg-gray-200">
                  <img
                    src={menu.image}
                    alt={menu.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 flex flex-col flex-grow">
                  <h3 className="font-bold text-sm mb-1 line-clamp-1">
                    {menu.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                    {menu.description}
                  </p>
                  <div className="mt-auto flex justify-between items-center">
                    <span className="font-bold text-primary-coffee">
                      Rp {menu.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => addToCart(menu)}
                      className="w-8 h-8 bg-action-green text-white rounded-full flex items-center justify-center hover:bg-green-600 transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            // Tampilan jika pencarian tidak ditemukan
            <div className="col-span-2 text-center py-10 text-gray-400">
              <p>Menu tidak ditemukan 😔</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

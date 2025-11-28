import { useState } from "react";
import { useCart } from "../context/CartContext";

const CartList = ({ onBack }) => {
  const { cartItems, decrementQuantity, addToCart } = useCart();

  // State untuk mengatur tahapan checkout
  // 'cart' = lihat keranjang
  // 'payment' = isi data & pilih pembayaran
  // 'success' = pesanan berhasil (tampilkan struk)
  const [status, setStatus] = useState("cart");

  // State untuk data pemesan
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    table: "",
    paymentMethod: "Tunai", // Default Tunai
  });

  // Hitung Total Harga
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Fungsi saat tombol "Bayar Sekarang" ditekan
  const handlePayment = () => {
    if (!customerInfo.name || !customerInfo.table) {
      alert("Mohon isi Nama dan Nomor Meja!");
      return;
    }
    setStatus("success"); // Pindah ke tampilan sukses
  };

  // --- TAMPILAN 1: STRUK BERHASIL (Final) ---
  if (status === "success") {
    return (
      <div className="min-h-screen bg-secondary-cream flex flex-col items-center justify-center p-6">
        <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm text-center relative overflow-hidden">
          {/* Hiasan bulat di atas */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-action-green"></div>

          <div className="w-16 h-16 bg-green-100 text-action-green rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✓</span>
          </div>
          <h2 className="text-2xl font-bold text-stone-800 mb-1">
            Pesanan Diterima!
          </h2>
          <p className="text-stone-500 text-sm mb-6">
            Tunjukkan layar ini ke kasir.
          </p>

          <div className="border-t border-dashed border-gray-300 py-4 text-left space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">Pemesan</span>
              <span className="font-bold">{customerInfo.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Meja</span>
              <span className="font-bold">{customerInfo.table}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Pembayaran</span>
              <span className="font-bold text-primary-coffee">
                {customerInfo.paymentMethod}
              </span>
            </div>
          </div>

          <div className="bg-stone-50 p-4 rounded-lg mb-6 max-h-40 overflow-y-auto">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm mb-1">
                <span>
                  {item.qty}x {item.name}
                </span>
                <span>{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
            <div className="border-t border-gray-300 mt-2 pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>Rp {total.toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="w-full bg-primary-coffee text-white py-3 rounded-xl font-bold hover:bg-brown-700 transition"
          >
            Pesan Lagi
          </button>
        </div>
      </div>
    );
  }

  // --- TAMPILAN 2: FORM PEMBAYARAN ---
  if (status === "payment") {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <header className="p-4 shadow-sm flex items-center gap-4">
          <button
            onClick={() => setStatus("cart")}
            className="text-2xl font-bold text-primary-coffee"
          >
            ←
          </button>
          <h1 className="text-xl font-bold text-primary-coffee">
            Informasi Pemesan
          </h1>
        </header>

        <main className="p-6 space-y-6">
          {/* Input Nama & Meja */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-stone-600 mb-1">
                Nama Pemesan
              </label>
              <input
                type="text"
                placeholder="Cth: Budi"
                className="w-full p-3 bg-secondary-cream rounded-xl focus:outline-primary-coffee"
                value={customerInfo.name}
                onChange={(e) =>
                  setCustomerInfo({ ...customerInfo, name: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-600 mb-1">
                Nomor Meja
              </label>
              <input
                type="number"
                placeholder="Cth: 12"
                className="w-full p-3 bg-secondary-cream rounded-xl focus:outline-primary-coffee"
                value={customerInfo.table}
                onChange={(e) =>
                  setCustomerInfo({ ...customerInfo, table: e.target.value })
                }
              />
            </div>
          </div>

          {/* Pilih Pembayaran */}
          <div>
            <label className="block text-sm font-bold text-stone-600 mb-2">
              Metode Pembayaran
            </label>
            <div className="grid grid-cols-2 gap-3">
              {["Tunai", "QRIS"].map((method) => (
                <button
                  key={method}
                  onClick={() =>
                    setCustomerInfo({ ...customerInfo, paymentMethod: method })
                  }
                  className={`p-4 rounded-xl border-2 font-bold transition
                    ${
                      customerInfo.paymentMethod === method
                        ? "border-primary-coffee bg-orange-50 text-primary-coffee"
                        : "border-gray-200 text-gray-400"
                    }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          {/* Info QRIS (Muncul jika pilih QRIS) */}
          {customerInfo.paymentMethod === "QRIS" && (
            <div className="bg-gray-100 p-4 rounded-xl flex flex-col items-center text-center animate-pulse">
              <p className="font-bold text-sm mb-2">Scan QRIS di Kasir</p>
              <div className="w-32 h-32 bg-white border flex items-center justify-center">
                <span className="text-xs text-gray-400">QR CODE AREA</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Tunjukkan bukti bayar ke kasir
              </p>
            </div>
          )}
        </main>

        <div className="mt-auto p-4 border-t">
          <div className="flex justify-between items-center mb-4">
            <span className="font-medium text-gray-500">Total Tagihan</span>
            <span className="font-bold text-xl text-primary-coffee">
              Rp {total.toLocaleString()}
            </span>
          </div>
          <button
            onClick={handlePayment}
            className="w-full bg-action-green text-white py-3 rounded-xl font-bold text-lg hover:bg-green-600 transition"
          >
            Bayar Sekarang
          </button>
        </div>
      </div>
    );
  }

  // --- TAMPILAN 3: LIST KERANJANG (Default) ---
  return (
    <div className="min-h-screen bg-secondary-cream flex flex-col">
      <header className="bg-white p-4 shadow-sm sticky top-0 z-50 flex items-center gap-4">
        <button
          onClick={onBack}
          className="text-2xl font-bold text-primary-coffee"
        >
          ←
        </button>
        <h1 className="text-xl font-bold text-primary-coffee">
          Keranjang Pesanan
        </h1>
      </header>

      <main className="flex-1 p-4 overflow-y-auto pb-32">
        {cartItems.length === 0 ? (
          <div className="text-center mt-20 text-gray-400">
            <p>Keranjang kosong.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-xl shadow-sm flex gap-4"
              >
                <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-stone-800 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-primary-coffee font-semibold">
                      Rp {(item.price * item.qty).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => decrementQuantity(item.id)}
                      className="w-7 h-7 bg-stone-200 rounded-full font-bold"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold w-4 text-center">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-7 h-7 bg-primary-coffee text-white rounded-full font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white p-4 rounded-t-2xl shadow-lg max-w-md mx-auto">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-500 font-medium">Total Pembayaran</span>
            <span className="text-xl font-bold text-primary-coffee">
              Rp {total.toLocaleString()}
            </span>
          </div>
          {/* UBAH DI SINI: Tombol sekarang mengubah status ke 'payment' */}
          <button
            onClick={() => setStatus("payment")}
            className="w-full bg-action-green text-white py-3 rounded-xl font-bold text-lg hover:bg-green-600 transition"
          >
            Checkout Sekarang
          </button>
        </div>
      )}
    </div>
  );
};

export default CartList;

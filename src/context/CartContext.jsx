import { createContext, useState, useEffect, useContext } from "react";

// 1. Membuat Context
const CartContext = createContext();

// 2. Provider: Tempat menyimpan state dan logika
export const CartProvider = ({ children }) => {
  // Ambil data dari LocalStorage saat aplikasi pertama kali dibuka
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("kopiSenjaCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Setiap kali cartItems berubah, simpan ke LocalStorage
  useEffect(() => {
    localStorage.setItem("kopiSenjaCart", JSON.stringify(cartItems));
  }, [cartItems]);

  // LOGIKA 1: Tambah ke Keranjang
  const addToCart = (item) => {
    const existItem = cartItems.find((x) => x.id === item.id);
    if (existItem) {
      // Jika barang sudah ada, tambah jumlahnya (qty + 1)
      setCartItems(
        cartItems.map((x) =>
          x.id === item.id ? { ...existItem, qty: existItem.qty + 1 } : x
        )
      );
    } else {
      // Jika barang belum ada, masukkan baru dengan qty 1
      setCartItems([...cartItems, { ...item, qty: 1 }]);
    }
  };

  // LOGIKA 2: Kurangi Jumlah (Decrement)
  const decrementQuantity = (itemId) => {
    const existItem = cartItems.find((x) => x.id === itemId);
    if (existItem.qty === 1) {
      // Jika sisa 1 dan dikurang, hapus item dari keranjang
      setCartItems(cartItems.filter((x) => x.id !== itemId));
    } else {
      // Kurangi qty
      setCartItems(
        cartItems.map((x) =>
          x.id === itemId ? { ...existItem, qty: existItem.qty - 1 } : x
        )
      );
    }
  };

  // LOGIKA 3: Hapus Item
  const removeFromCart = (itemId) => {
    setCartItems(cartItems.filter((x) => x.id !== itemId));
  };

  // Menggabungkan semua data dan fungsi untuk dikirim ke komponen lain
  const value = {
    cartItems,
    addToCart,
    decrementQuantity,
    removeFromCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// 3. Custom Hook agar mudah dipanggil
export const useCart = () => {
  return useContext(CartContext);
};

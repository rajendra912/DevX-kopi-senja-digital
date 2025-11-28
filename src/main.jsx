import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
// Import Provider yang sudah kita buat
import { CartProvider } from "./context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Bungkus App dengan CartProvider */}
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);

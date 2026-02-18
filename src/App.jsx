import React from "react";
import { CartProvider } from "./context/CartContext";
import ProductGrid from "./component/ProductGrid";
import Cart from "./component/cart";
import "./styles/App.css";

function App() {
  return (
    <CartProvider>
      <div className="app">
        <ProductGrid />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;

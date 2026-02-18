import React from "react";
import products from "../data.json";
import Product from "./product";

function ProductGrid() {
  return (
    <section>
      <div>
        <h1>Desserts</h1>
        <div className="product-grid">
          {products.map((product, index) => (
            <Product key={index} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;

import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Product({ product }) {
  const { cart, addToCart, increaseQty, decreaseQty } = useContext(CartContext);

  const cartItem = cart.find((item) => item.name === product.name);

  return (
    <div className="product-card">
      <div className="dessert-cons">
        <img
          src={product.image.desktop}
          alt={product.name}
          width="250"
          className="product-img"
        />

        {!cartItem ? (
          <div className="add-to-cart tt">
            <button
              className="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              <img src="/images/icon-add-to-cart.svg" />
              Add to cart
            </button>
          </div>
        ) : (
          <div className="quantity-controls ts">
            <button onClick={() => decreaseQty(product.name)}>
              <img
                src="/images/icon-decrement-quantity.svg"
                className="minus"
              />
            </button>

            <span>{cartItem.quantity}</span>

            <button onClick={() => increaseQty(product.name)}>
              <img
                src="/images/icon-increment-quantity.svg"
                className="plus"
              />
            </button>
          </div>
        )}
      </div>
      <p className="category">{product.category}</p>
      <h3>{product.name}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
    </div>
  );
}

export default Product;

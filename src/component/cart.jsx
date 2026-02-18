import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeItem, total, confirmOrder, startNewOrder, showModal } =
    useContext(CartContext);

  return (
    <>
      <div className="cart">
        <h2>Your Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <div className="empty-cart">
            {" "}
            <img src="/images/illustration-empty-cart.svg" alt="Empty can" />
            <p>Your added item will appear here.</p>
          </div>
        ) : (
          <>
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-left">
                  <p className="cart-name">{item.name}</p>

                  <div className="cart-pricing">
                    <p className="cart-qty">{item.quantity}x</p>

                    <p className="cart-unit">@ ${item.price.toFixed(2)}</p>

                    <p className="cart-item-total">
                      ${(item.quantity * item.price).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.name)}
                  >
                    <img src="/images/icon-remove-item.svg" alt="remove" />
                  </button>
                </div>
              </div>
            ))}

            <div className="order-total">
              <p>Order Total</p>
              <h3>${total.toFixed(2)}</h3>
            </div>

            <div className="carbon-neutral">
              <span>
                <img src="/images/icon-carbon-neutral.svg" />
                This is a<strong>carbon-neutral</strong> delivery
              </span>
            </div>
            <div className="confirm-con">
              <button className="confirm-btn" onClick={confirmOrder}>
                Confirm Order
              </button>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <img
              src="/images/icon-order-confirmed.svg"
              alt="Checked Logo"
              className="Confirm"
            />

            <h2>Order Confirmed</h2>
            <p className="enjoy">We hope you enjoy your food!</p>

            {cart.map((item, index) => (
              <div key={index} className="confirmation-items">
                <div className="confirmation-item">
                  <div>
                    <img
                      src={item.image.thumbnail}
                      alt={item.name}
                      width="50"
                      className="tb-img"
                    />
                  </div>
                  <div className="confirm-left">
                    <p className="cart-name">{item.name}</p>

                    <div className="confirm-pricing">
                      <span className="cart-qty">{item.quantity}x</span>

                      <span className="confirm-unit">
                        @ ${item.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="confrim-item-total">
                    ${(item.quantity * item.price).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}

            <div className="order-total confirm-total">
              <p>Order Total</p>
              <h3>${total.toFixed(2)}</h3>
            </div>

            <button onClick={startNewOrder}>Start New Order</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;

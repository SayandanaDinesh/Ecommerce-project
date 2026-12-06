import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeCartItem,
  clearBackendCart,
  updateCartItem,
} from "../redux/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items } = useSelector((state) => state.cart);

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");

  const subtotal = items.reduce(
    (sum, item) =>
      sum + Number(item.price) * item.quantity,
    0
  );

  const discount = promoApplied ? subtotal * 0.2 : 0;
  const deliveryFee = items.length > 0 ? 15 : 0;
  const total = subtotal - discount + deliveryFee;

 const formatPrice = (price) =>
  `₹${Number(price).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "SAVE20") {
      setPromoApplied(true);
      setPromoMessage("20% discount applied!");
    } else {
      setPromoApplied(false);
      setPromoMessage("Invalid promo code.");
    }
  };

const changeQuantity = (item, quantity) => {
  if (quantity < 1) return;

  if (item.stock > 0 && quantity > item.stock) return;

  dispatch(
    updateCartItem({
      cartItemId: item.cartItemId,
      quantity,
    })
  );
};
  return (
    <div className="cart-page">
      <div className="cart-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <span>Cart</span>
      </div>

      <h1 className="cart-heading">YOUR CART</h1>

      {items.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="shop-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-layout">
            <div className="cart-products">
              {items.map((item) => (
                <div className="cart-item" key={item.cartItemId}>
                  <div className="cart-image">
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  </div>

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>

                    {item.size && (
                      <p>
                        <span>Size:</span> {item.size}
                      </p>
                    )}

                    {item.color && (
                      <p>
                        <span>Color:</span> {item.color}
                      </p>
                    )}

                    <div className="cart-item-bottom">
                      <strong>
                        {formatPrice(item.price)}
                      </strong>

                      <div className="quantity-controls">
                        <button
                          type="button"
                          onClick={() =>
                            changeQuantity(
                              item,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            changeQuantity(
                              item,
                              item.quantity + 1
                            )
                          }
                          disabled={
                            item.stock > 0 &&
                            item.quantity >= item.stock
                          }
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="delete-item"
                   onClick={() =>
  dispatch(removeCartItem(item.cartItemId))
}
                    aria-label={`Remove ${item.name}`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v5M14 11v5" />
                    </svg>
                  </button>
                </div>
              ))}

              <button
                type="button"
                className="clear-cart-button"
                onClick={() => dispatch(clearBackendCart())}
              >
                Clear cart
              </button>
            </div>

            <div className="order-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="summary-row">
                <span>Discount (-20%)</span>
                <strong className="discount-price">
                  -{formatPrice(discount)}
                </strong>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <strong>{formatPrice(deliveryFee)}</strong>
              </div>

              <div className="summary-divider" />

              <div className="summary-total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <div className="promo-container">
                <input
                  type="text"
                  placeholder="♢  Add promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button type="button" onClick={applyPromo}>
                  Apply
                </button>
              </div>

              {promoMessage && (
                <p
                  className={
                    promoApplied
                      ? "promo-message success"
                      : "promo-message error"
                  }
                >
                  {promoMessage}
                </p>
              )}

              <button
                type="button"
                className="checkout-button"
                onClick={() =>
  navigate("/checkout", {
    state: {
      promoCode: promoApplied ? "SAVE20" : "",
    },
  })
}
              >
                Go to checkout <span>→</span>
              </button>

              <button
                type="button"
                className="continue-shopping"
                onClick={() => navigate("/products")}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
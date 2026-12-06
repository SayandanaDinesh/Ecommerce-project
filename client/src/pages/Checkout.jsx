
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import { useSelector, useDispatch } from "react-redux";
import { clearBackendCart } from "../redux/cartSlice";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);
  const token = useSelector((state) => state.auth.token);
  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  const promoCode = location.state?.promoCode || "";

  const [form, setForm] = useState({
    customer_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const subtotal = items.reduce(
    (sum, item) =>
      sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const discount =
    promoCode === "SAVE20" ? subtotal * 0.2 : 0;

  const deliveryFee = items.length > 0 ? 15 : 0;

  const total = subtotal - discount + deliveryFee;

  const formatPrice = (price) =>
    `₹${Number(price).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isLoggedIn || !token) {
      setError("Please log in before placing your order.");
      return;
    }

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        ...form,
        promo_code: promoCode,
        items: items.map((item) => ({
          product_id: item.id,
          quantity: item.quantity || 1,
          size: item.size || "",
          color: item.color || "",
        })),
      };

      const response = await api.post(
        "orders/",
        orderData,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      console.log("Order created:", response.data);

      dispatch(clearBackendCart());
      navigate("/orders");
    } catch (err) {
      console.error(
        "Checkout error:",
        err.response?.data || err
      );

      const errorData = err.response?.data;

      if (typeof errorData === "object" && errorData !== null) {
        const messages = Object.values(errorData).flatMap(
          (value) =>
            Array.isArray(value) ? value : [String(value)]
        );

        setError(messages.join(" "));
      } else {
        setError(
          errorData ||
            "Unable to place order. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-form">
      <h1>Checkout</h1>

      {items.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <button
            type="button"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="customer_name"
              value={form.customer_name}
              onChange={handleChange}
              placeholder="Full Name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              required
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              required
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              required
            />
          </div>

          <div className="form-group">
            <label>PIN Code</label>
            <input
              type="text"
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              placeholder="PIN Code"
              required
            />
          </div>

          <div className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Discount (-20%)</span>
              <strong>
                -{formatPrice(discount)}
              </strong>
            </div>

            <div className="summary-row">
              <span>Delivery Fee</span>
              <strong>{formatPrice(deliveryFee)}</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            {promoCode === "SAVE20" && (
              <p>Promo code SAVE20 applied!</p>
            )}
          </div>

          {error && (
            <p className="checkout-error">{error}</p>
          )}

          <button
            type="submit"
            className="place-order-button"
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      )}
    </div>
  );
}

export default Checkout;

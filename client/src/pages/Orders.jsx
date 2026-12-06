
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../services/api";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = useSelector((state) => state.auth.token);
  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  useEffect(() => {
    const fetchOrders = async () => {
      if (!isLoggedIn || !token) {
        setError("Please log in to view your orders.");
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("orders/", {
          headers: {
            Authorization: `Token ${token}`,
          },
        });

        const data = response.data;
        setOrders(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error("Orders error:", err.response?.data || err);

        setError(
          err.response?.status === 401
            ? "Your session has expired. Please log in again."
            : "Unable to load orders. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, isLoggedIn]);

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  if (loading) return <p>Loading orders...</p>;

  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="my-orders">
      <h1>My Orders</h1>
      <p className="orders-subtitle">
        Track and manage your purchases.
      </p>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>No orders found</h2>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-header">
              <div>
                <h3>Order #{order.id}</h3>
                <span className="order-date">
                  {order.created_at
                    ? new Date(order.created_at).toLocaleDateString("en-IN")
                    : "N/A"}
                </span>
              </div>

              <span
                className={`order-status ${(order.status || "pending")
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {order.status || "Pending"}
              </span>
            </div>

            <div className="order-customer-details">
              <h4>Delivery Details</h4>
              <p><strong>Name:</strong> {order.customer_name}</p>
              <p><strong>Email:</strong> {order.email}</p>
              <p><strong>Phone:</strong> {order.phone}</p>
              <p>
                <strong>Address:</strong>{" "}
                {order.address}, {order.city} - {order.pincode}
              </p>
            </div>

            <div className="order-items">
              <h4>Ordered Products</h4>

              {order.items?.length > 0 ? (
                order.items.map((item, index) => (
                  <div
                    className="order-item"
                    key={`${order.id}-${item.product_id}-${index}`}
                  >
                    <div className="order-product-info">
                      <strong>{item.product_name}</strong>

                      <p>Quantity: {item.quantity}</p>

                      {item.size && (
                        <p>Size: {item.size}</p>
                      )}

                      {item.color && (
                        <p>Color: {item.color}</p>
                      )}

                      <p>Price: {formatPrice(item.price)}</p>
                    </div>

                    <strong>
                      {formatPrice(item.subtotal)}
                    </strong>
                  </div>
                ))
              ) : (
                <p>No product details available.</p>
              )}
            </div>

            <div className="order-footer">
              <span>Total Amount</span>
              <strong>{formatPrice(order.total_amount)}</strong>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;

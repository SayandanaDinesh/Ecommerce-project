
import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="order-success-page">
      <div className="success-icon">✓</div>

      <h1>Order Confirmed!</h1>
      <p className="success-message">
        Thank you for your purchase. Your order has
        been placed successfully.
      </p>

      {order?.id && (
        <div className="success-order-number">
          Order Number: <strong>#{order.id}</strong>
        </div>
      )}

      {order?.total_amount != null && (
        <p className="success-total">
          Total: ₹{Number(order.total_amount).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
          })}
        </p>
      )}

      <div className="success-actions">
        <Link to="/orders" className="view-orders-button">
          View My Orders
        </Link>

        <Link to="/products" className="continue-button">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
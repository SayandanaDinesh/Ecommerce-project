
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import api from "../services/api";
import { resetCart } from "../redux/cartSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.length;

  const { isLoggedIn, refresh } = useSelector(
    (state) => state.auth
  );

  const handleLogout = async () => {
    try {
      if (refresh) {
        await api.post("accounts/logout/", {
          refresh: refresh,
        });
      }
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
  dispatch(logout());
  dispatch(resetCart());
  navigate("/login");
}
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        STYLE<span>HUB</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
      </nav>

      <div className="nav-actions">
        <Link to="/cart" className="cart-link">
          Cart
          <span className="cart-count">
            {cartCount}
          </span>
        </Link>

        {isLoggedIn ? (
          <button
            className="text-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="login-link">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Navbar;

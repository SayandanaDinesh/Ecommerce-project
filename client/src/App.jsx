
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./redux/ProductSlice";
import { Routes, Route, Navigate } from "react-router-dom";
import { fetchCart } from "./redux/cartSlice";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Footer from "./components/Footer";

// Protect routes that require login
function ProtectedRoute({ children }) {
  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

function App() {
  const dispatch = useDispatch();

  const { loading, error } = useSelector(
    (state) => state.products
  );
  const isLoggedIn = useSelector(
  (state) => state.auth.isLoggedIn
);

useEffect(() => {
  if (isLoggedIn) {
    dispatch(fetchCart());
  }
}, [dispatch, isLoggedIn]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <>
        <Navbar />
        <h2>Loading products...</h2>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <h2>Error: {JSON.stringify(error)}</h2>
      </>
    );
  }

  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route path="/orders" element={<Orders />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;


import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { addCartItem } from "../redux/cartSlice";
import ProductReviews from "../components/ProductReviews";
import api from "../services/api";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { products, loading } = useSelector(
    (state) => state.products
  );

  const [activeTab, setActiveTab] = useState("details");
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("Olive");
  const [selectedSize, setSelectedSize] = useState("Large");
  const [selectedImage, setSelectedImage] = useState("");

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  const product = products.find(
    (item) => String(item.id) === id
  );

  const image = selectedImage || product?.image;

  // Fetch reviews for the current product
  useEffect(() => {
    let isActive = true;

    const fetchReviews = async () => {
      setReviewsLoading(true);

      try {
        const response = await api.get(
          `products/${id}/reviews/`
        );

        const data = response.data;
        const reviewList = Array.isArray(data)
          ? data
          : data.results || [];

        if (isActive) {
          setReviews(reviewList);
        }
      } catch (error) {
        console.error("Unable to load reviews:", error);
        if (isActive) {
          setReviews([]);
        }
      } finally {
        if (isActive) {
          setReviewsLoading(false);
        }
      }
    };

    fetchReviews();

    return () => {
      isActive = false;
    };
  }, [id]);

  if (loading) {
    return <h2>Loading product...</h2>;
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <Link to="/products">Back to Shop</Link>
      </div>
    );
  }

  // Calculate average rating
  const averageRating =
    reviews.length > 0
      ? reviews.reduce(
          (sum, review) => sum + Number(review.rating || 0),
          0
        ) / reviews.length
      : 0;

const handleAddToCart = async () => {
  try {
    await dispatch(
      addCartItem({
        ...product,
        quantity,
        color: selectedColor,
        size: selectedSize,
      })
    ).unwrap();

    alert("Product added to cart!");
  } catch (error) {
    console.error("Add to cart error:", error);
    alert("Unable to add product to cart. Please try again.");
  }
};

  return (
    <div className="product-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link> /
        <Link to="/products"> Shop</Link> /
        <span> {product.category}</span> /
        <span> {product.name}</span>
      </div>

      <div className="product-details">
        {/* Product gallery */}
        <div className="product-gallery">
          <div className="product-thumbnails">
            {[product.image].filter(Boolean).map((img, index) => (
              <button
                key={index}
                type="button"
                className={
                  (selectedImage || product.image) === img
                    ? "thumbnail active"
                    : "thumbnail"
                }
                onClick={() => setSelectedImage(img)}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${index + 1}`}
                />
              </button>
            ))}
          </div>

          <div className="product-details-image">
            <img src={image} alt={product.name} />
          </div>
        </div>

        {/* Product information */}
        <div className="product-details-info">
          <h1>{product.name}</h1>

          {/* Actual review rating */}
          <div className="product-rating">
            <span className="rating-stars">
              {reviewsLoading
                ? "☆☆☆☆☆"
                : "★".repeat(Math.round(averageRating)) +
                  "☆".repeat(5 - Math.round(averageRating))}
            </span>

            <span className="rating-placeholder">
              {reviewsLoading
                ? "Loading ratings..."
                : reviews.length > 0
                ? `${averageRating.toFixed(1)}/5 (${reviews.length} reviews)`
                : "No reviews yet"}
            </span>
          </div>

          <h2 className="product-price">
            ₹{Number(product.price).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </h2>

          <p className="product-description">
            {product.description}
          </p>

          {/* Color selection */}
          <div className="variant-section">
            <p className="variant-label">Select Color</p>

            <div className="color-options">
              {[
                { name: "Olive", color: "#45452e" },
                { name: "Green", color: "#294d46" },
                { name: "Navy", color: "#30304f" },
              ].map((item) => (
                <button
                  key={item.name}
                  type="button"
                  title={item.name}
                  aria-label={item.name}
                  className={`color-swatch ${
                    selectedColor === item.name ? "selected" : ""
                  }`}
                  style={{ backgroundColor: item.color }}
                  onClick={() => setSelectedColor(item.name)}
                />
              ))}
            </div>

            <p className="selected-option">
              Selected: {selectedColor}
            </p>
          </div>

          {/* Size selection */}
          <div className="variant-section">
            <p className="variant-label">Choose Size</p>

            <div className="size-options">
              {["Small", "Medium", "Large", "X-Large"].map(
                (size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-button ${
                      selectedSize === size ? "selected" : ""
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Product information */}
          <div className="product-meta">
            <p>
              <strong>Category:</strong> {product.category}
            </p>
            <p>
              <strong>Stock:</strong>{" "}
              {product.stock > 0
                ? `${product.stock} available`
                : "Out of Stock"}
            </p>
          </div>

          {/* Quantity */}
          <div className="quantity-section">
            <strong>Quantity</strong>

            <div className="quantity-control">
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                disabled={quantity <= 1}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((q) =>
                    Math.min(Number(product.stock), q + 1)
                  )
                }
                disabled={quantity >= Number(product.stock)}
              >
                +
              </button>
            </div>
          </div>

          <button
            className="add-cart-button"
            onClick={handleAddToCart}
            disabled={
              Number(product.stock) <= 0 ||
              quantity > Number(product.stock)
            }
          >
            {Number(product.stock) > 0
              ? "Add to Cart"
              : "Out of Stock"}
          </button>

          <Link to="/products" className="back-to-shop">
            ← Back to Shop
          </Link>
        </div>
      </div>

      {/* Product tabs */}
      <div className="product-tabs">
        <div className="product-tab-buttons">
          <button
            className={activeTab === "details" ? "active" : ""}
            onClick={() => setActiveTab("details")}
          >
            Product Details
          </button>

          <button
            className={activeTab === "reviews" ? "active" : ""}
            onClick={() => setActiveTab("reviews")}
          >
            Rating &amp; Reviews ({reviews.length})
          </button>

          <button
            className={activeTab === "faqs" ? "active" : ""}
            onClick={() => setActiveTab("faqs")}
          >
            FAQs
          </button>
        </div>

        <div className="product-tab-content">
          {activeTab === "details" && (
            <div className="details-tab">
              <h2>Product Details</h2>
              <p>{product.description}</p>
              <p>
                <strong>Category:</strong> {product.category}
              </p>
              <p>
                <strong>Availability:</strong>{" "}
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </p>
            </div>
          )}

          {activeTab === "reviews" && (
            <ProductReviews />
          )}

          {activeTab === "faqs" && (
            <div className="faqs-tab">
              <h2>Frequently Asked Questions</h2>

              <details>
                <summary>Is this product available?</summary>
                <p>
                  {product.stock > 0
                    ? "Yes, this product is currently in stock."
                    : "This product is currently out of stock."}
                </p>
              </details>

              <details>
                <summary>How can I place an order?</summary>
                <p>
                  Add the product to your cart and proceed
                  to checkout to place your order.
                </p>
              </details>

              <details>
                <summary>Can I review this product?</summary>
                <p>
                  Log in and use the Rating &amp; Reviews
                  tab to submit your review.
                </p>
              </details>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
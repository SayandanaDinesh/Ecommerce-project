
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../redux/ProductSlice";
import api from "../services/api";
import "./ProductReview.css";

function ProductReviews() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const token = useSelector((state) => state.auth.token);
  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(
          `products/${id}/reviews/`
        );

        const data = response.data;
        setReviews(
          Array.isArray(data) ? data : data.results || []
        );
      } catch (err) {
        console.error("Review loading error:", err);
        setError("Unable to load reviews.");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setReviews((prev) => [response.data, ...prev]);
    await dispatch(fetchProducts());
    setError("");
    setSuccess("");
    

    if (!isLoggedIn || !token) {
      setError("Please log in to submit a review.");
      return;
    }

    if (!comment.trim()) {
      setError("Please write a review.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await api.post(
        `products/${id}/reviews/`,
        {
          rating: Number(rating),
          comment: comment.trim(),
        },
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      setReviews((prev) => [response.data, ...prev]);
      setComment("");
      setRating(5);
      setSuccess("Your review was submitted successfully!");
    
} catch (err) {
  const data = err.response?.data;
  console.error("Review submission error:", data || err);

  if (typeof data === "string") {
    setError(data);
  } else if (data && typeof data === "object") {
    const messages = Object.values(data).flatMap((value) =>
      Array.isArray(value) ? value : [String(value)]
    );
    setError(messages.join(" "));
  } else {
    setError("Unable to submit your review. Please try again.");
  }
} finally {
  setSubmitting(false);
}
  };

  const averageRating = reviews.length
    ? reviews.reduce(
        (sum, review) => sum + Number(review.rating), 0
      ) / reviews.length
    : 0;

  return (
    <section className="reviews-section">
      <h2>Customer Reviews</h2>

      <div className="reviews-summary">
        <span className="average-rating">
          {averageRating.toFixed(1)}
        </span>
        <div>
          <div className="review-stars">
            {"★".repeat(Math.round(averageRating))}
            {"☆".repeat(5 - Math.round(averageRating))}
          </div>
          <p>{reviews.length} reviews</p>
        </div>
      </div>

      <div className="review-form">
        <h3>Write a Review</h3>

        {isLoggedIn ? (
          <form onSubmit={handleSubmit}>
            <label>Your rating</label>

            <div className="rating-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className={star <= rating ? "selected" : ""}
                  onClick={() => setRating(star)}
                  aria-label={`${star} stars`}
                >
                  ★
                </button>
              ))}
            </div>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your review..."
              rows={4}
              required
            />

            {error && <p className="review-error">{error}</p>}
            {success && (
              <p className="review-success">{success}</p>
            )}

            <button
              type="submit"
              className="review-submit"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        ) : (
          <p>Please log in to write a review.</p>
        )}
      </div>

      <div className="review-list">
        <h3>All Reviews</h3>

        {loading ? (
          <p>Loading reviews...</p>
        ) : error && reviews.length === 0 ? (
          <p>{error}</p>
        ) : reviews.length === 0 ? (
          <p>
            No reviews yet. Be the first to review this product!
          </p>
        ) : (
          reviews.map((review) => (
            <div className="review-card" key={review.id}>
              <strong>{review.user_name || "Customer"}</strong>

              <div className="review-stars">
                {"★".repeat(Number(review.rating))}
                {"☆".repeat(5 - Number(review.rating))}
              </div>

              <p>{review.comment}</p>
              <small>
                {new Date(review.created_at).toLocaleDateString("en-IN")}
              </small>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default ProductReviews;
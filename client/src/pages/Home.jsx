
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./Home.css";

const brands = ["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"];

const styles = [
  {
    name: "Casual",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
  },
  {
    name: "Formal",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
  },
  {
    name: "Party",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600",
  },
  {
    name: "Gym",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
  },
];

function ProductGrid({ products }) {
  if (!products.length) {
    return <p className="empty-products">No products available.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <Link to={`/products/${product.id}`} className="product-image">
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/400x500?text=Product";
              }}
            />
          </Link>

          <h3>{product.name}</h3>
          <p className="product-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </p>
          <Link
            to={`/products/${product.id}`}
            className="view-button"
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}

function Home() {
  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const newArrivals = products.slice(0, 4);
  // This uses the available products as featured picks.
  // Actual best-selling order requires sales data from the backend.
  const topSelling = products.slice(0, 4);

  return (
    <main className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-subtitle">NEW COLLECTION</p>
          <h1>Find Clothes That Match Your Style</h1>
          <p className="hero-description">
            Discover the latest trends and express your
            personality with our clothing collection.
          </p>
          <Link to="/products" className="shop-button">
            Shop Now
          </Link>
          <div className="hero-stats">
            <div>
              <strong>New</strong>
              <span>Collections</span>
            </div>
            <div>
              <strong>Easy</strong>
              <span>Shopping</span>
            </div>
            <div>
              <strong>Style</strong>
              <span>For Everyone</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
            alt="Fashion collection"
          />
        </div>
      </section>

      {/* Brands */}
      <section className="brand-strip">
        {brands.map((brand) => (
          <span key={brand}>{brand}</span>
        ))}
      </section>

      {/* New Arrivals */}
      <section className="home-section">
        <div className="section-heading">
          <h2>NEW ARRIVALS</h2>
          <Link to="/products">View All →</Link>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p className="home-error">
            Unable to load products. Please try again.
          </p>
        ) : (
          <ProductGrid products={newArrivals} />
        )}
      </section>

      {/* Top Selling */}
      <section className="home-section">
        <div className="section-heading">
          <h2>TOP SELLING</h2>
          <Link to="/products">View All →</Link>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <ProductGrid products={topSelling} />
        )}
      </section>

      {/* Browse by style */}
      <section className="style-section">
        <h2>BROWSE BY DRESS STYLE</h2>
        <div className="style-grid">
          {styles.map((style) => (
            <Link
              to="/products"
              className="style-card"
              key={style.name}
            >
              <img src={style.image} alt={`${style.name} fashion`} />
              <span>{style.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Customer feedback */}
      <section className="feedback-section">
        <h2>YOUR FEEDBACK MATTERS</h2>
        <p>
          Have you shopped with us? We'd love to hear about
          your experience.
        </p>
        <Link to="/products" className="feedback-button">
          Explore Our Collection
        </Link>
      </section>

      {/* Newsletter banner */}
      <section className="newsletter-section">
        <div>
          <h2>STAY UPDATED ABOUT OUR LATEST OFFERS</h2>
          <p>
            Explore our collection and discover something
            new for your wardrobe.
          </p>
        </div>
        <Link to="/products" className="newsletter-button">
          Shop Now →
        </Link>
      </section>
    </main>
  );
}

export default Home;
import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addCartItem } from "../redux/cartSlice";
import "./product.css";

const colorMap = {
  Black: "#111111",
  White: "#ffffff",
  Red: "#ef1717",
  Blue: "#2563eb",
  Green: "#16a34a",
  Yellow: "#facc15",
  Pink: "#ec4899",
  Brown: "#92400e",
};



function toList(value) {
  if (Array.isArray(value)) {
    return value
      .flat(Infinity)
      .map(String)
      .map((v) => v.trim())
      .filter(Boolean);
  }

  if (
    typeof value !== "string" ||
    !value.trim()
  ) {
    return [];
  }

  const trimmed = value.trim();

  try {
    const parsed = JSON.parse(trimmed);

    if (Array.isArray(parsed)) {
      return parsed
        .flat(Infinity)
        .map(String)
        .map((v) => v.trim())
        .filter(Boolean);
    }
  } catch {
    // comma separated value
  }

  return trimmed
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}



function getColors(product) {
  return toList(
    product.colors ?? product.color
  );
}

function getSizes(product) {
  return toList(
    product.sizes ?? product.size
  );
}

function getStyles(product) {
  return toList(
    product.dress_styles ??
      product.dress_style ??
      product.styles ??
      product.style
  );
}

function normalize(value) {
  return String(value)
    .trim()
    .toLowerCase();
}

function getColorCode(color) {
  const found = Object.keys(colorMap).find(
    (name) =>
      normalize(name) === normalize(color)
  );

  return found
    ? colorMap[found]
    : "#e5e5e5";
}

/* =========================================
   PRODUCTS
========================================= */

function Products() {
  const {
    products = [],
    loading,
    error,
  } = useSelector(
    (state) => state.products
  );

  const dispatch = useDispatch();

  /* =========================================
     FILTER SIDEBAR
  ========================================= */

  const [filterOpen, setFilterOpen] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [sortBy, setSortBy] =
    useState("newest");

  const [category, setCategory] =
    useState("All");

  const [selectedColors, setSelectedColors] =
    useState([]);

  const [selectedSizes, setSelectedSizes] =
    useState([]);

  const [selectedStyles, setSelectedStyles] =
    useState([]);

  const [minPrice, setMinPrice] =
    useState(0);

  const [maxPrice, setMaxPrice] =
    useState(10000);

  const [showColors, setShowColors] = useState(true);
  const [showSizes, setShowSizes] = useState(true);
  const [showCategory, setShowCategory] = useState(true);
  const [showPrice, setShowPrice] = useState(true);
  const [showStyles, setShowStyles] = useState(true);


  const [appliedFilters, setAppliedFilters] =
    useState({
      category: "All",
      colors: [],
      sizes: [],
      styles: [],
      minPrice: 0,
      maxPrice: 10000,
    });

  /* =========================================
     CATEGORIES
  ========================================= */

  const categories = useMemo(() => {
    const list = products
      .map((product) =>
        String(
          product.category || ""
        ).trim()
      )
      .filter(Boolean);

    return [
      "All",
      ...new Set(list),
    ];
  }, [products]);

  /* =========================================
     COLORS
  ========================================= */

  const commonColors = [
  "Black",
  "White",
  "Red",
  "Blue",
  "Green",
  "Yellow",
  "Pink",
  "Brown",
];

const availableColors = useMemo(() => {
  return commonColors.filter((commonColor) => {
    return products.some((product) => {
      const productColors = getColors(product);

      return productColors.some((productColor) => {
        const color = normalize(productColor);

        if (
          commonColor === "Black"
        ) {
          return (
            color.includes("black")
          );
        }

        if (
          commonColor === "White"
        ) {
          return (
            color.includes("white")
          );
        }

        if (
          commonColor === "Red"
        ) {
          return (
            color.includes("red") ||
            color.includes("maroon") ||
            color.includes("wine")
          );
        }

        if (
          commonColor === "Blue"
        ) {
          return (
            color.includes("blue") ||
            color.includes("navy") ||
            color.includes("royal") ||
            color.includes("midnight") ||
            color.includes("teal")
          );
        }

        if (
          commonColor === "Green"
        ) {
          return (
            color.includes("green") ||
            color.includes("olive")
          );
        }

        if (
          commonColor === "Yellow"
        ) {
          return color.includes("yellow");
        }

        if (
          commonColor === "Pink"
        ) {
          return color.includes("pink");
        }

        if (
          commonColor === "Brown"
        ) {
          return (
            color.includes("brown") ||
            color.includes("beige") ||
            color.includes("peach")
          );
        }

        return false;
      });
    });
  });
}, [products]);

 

  const availableSizes = useMemo(() => {
    return [
      ...new Set(
        products
          .flatMap(getSizes)
          .map((size) =>
            String(size).trim()
          )
          .filter(Boolean)
      ),
    ].sort((a, b) =>
      a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base",
      })
    );
  }, [products]);

  /* =========================================
     DRESS STYLES
  ========================================= */

  const availableStyles = useMemo(() => {
    return [
      ...new Set(
        products
          .flatMap(getStyles)
          .map((style) =>
            String(style).trim()
          )
          .filter(Boolean)
      ),
    ].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [products]);

  /* =========================================
     TOGGLE CHECKBOX / COLOR / SIZE
  ========================================= */

  const toggleItem = (
    setList,
    item
  ) => {
    setList((current) => {
      const exists = current.some(
        (value) =>
          normalize(value) ===
          normalize(item)
      );

      if (exists) {
        return current.filter(
          (value) =>
            normalize(value) !==
            normalize(item)
        );
      }

      return [...current, item];
    });
  };

  /* =========================================
     APPLY FILTER
  ========================================= */

  const applyFilters = () => {
    setAppliedFilters({
      category: category,
      colors: [...selectedColors],
      sizes: [...selectedSizes],
      styles: [...selectedStyles],
      minPrice: Number(minPrice),
      maxPrice: Number(maxPrice),
    });

    setFilterOpen(false);
  };

  /* =========================================
     CLEAR ALL
  ========================================= */

  const clearFilters = () => {
    setCategory("All");

    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedStyles([]);

    setMinPrice(0);
    setMaxPrice(10000);

    setAppliedFilters({
      category: "All",
      colors: [],
      sizes: [],
      styles: [],
      minPrice: 0,
      maxPrice: 10000,
    });
  };

  /* =========================================
     FILTER PRODUCTS
  ========================================= */

  const filteredProducts = useMemo(() => {
    const term =
      search.trim().toLowerCase();

    const result = products.filter(
      (product) => {
        /* SEARCH */

        const name = String(
          product.name || ""
        ).toLowerCase();

        const brand = String(
          product.brand || ""
        ).toLowerCase();

        const matchesSearch =
          name.includes(term) ||
          brand.includes(term);

        /* CATEGORY */

        const matchesCategory =
          appliedFilters.category ===
            "All" ||
          normalize(
            product.category
          ) ===
            normalize(
              appliedFilters.category
            );

        /* PRICE */

        const price =
          Number(product.price) || 0;

        const matchesPrice =
          price >=
            Number(
              appliedFilters.minPrice
            ) &&
          price <=
            Number(
              appliedFilters.maxPrice
            );


/* PRODUCT COLORS */

const productColors = getColors(product).map(normalize);

const matchesColor =
  appliedFilters.colors.length === 0 ||
  appliedFilters.colors.some((selectedColor) => {
    const selected = normalize(selectedColor);

    return productColors.some((productColor) => {
      if (selected === "black") {
        return productColor.includes("black");
      }

      if (selected === "white") {
        return productColor.includes("white");
      }

      if (selected === "red") {
        return (
          productColor.includes("red") ||
          productColor.includes("maroon") ||
          productColor.includes("wine")
        );
      }

      if (selected === "blue") {
        return (
          productColor.includes("blue") ||
          productColor.includes("navy") ||
          productColor.includes("royal") ||
          productColor.includes("midnight") ||
          productColor.includes("teal")
        );
      }

      if (selected === "green") {
        return (
          productColor.includes("green") ||
          productColor.includes("olive")
        );
      }

      if (selected === "yellow") {
        return productColor.includes("yellow");
      }

      if (selected === "pink") {
        return productColor.includes("pink");
      }

      if (selected === "brown") {
        return (
          productColor.includes("brown") ||
          productColor.includes("beige") ||
          productColor.includes("peach")
        );
      }

      return productColor === selected;
    });
  });

        /* PRODUCT SIZES */

        const productSizes =
          getSizes(product).map(
            normalize
          );

        const matchesSize =
          appliedFilters.sizes.length ===
            0 ||
          appliedFilters.sizes.some(
            (size) =>
              productSizes.includes(
                normalize(size)
              )
          );

        /* PRODUCT STYLES */

        const productStyles =
          getStyles(product).map(
            normalize
          );

        const matchesStyle =
          appliedFilters.styles.length ===
            0 ||
          appliedFilters.styles.some(
            (style) =>
              productStyles.includes(
                normalize(style)
              )
          );

        return (
          matchesSearch &&
          matchesCategory &&
          matchesPrice &&
          matchesColor &&
          matchesSize &&
          matchesStyle
        );
      }
    );

    /* =====================================
       SORT
    ===================================== */

    return result.sort((a, b) => {
      if (sortBy === "price-low") {
        return (
          Number(a.price) -
          Number(b.price)
        );
      }

      if (sortBy === "price-high") {
        return (
          Number(b.price) -
          Number(a.price)
        );
      }

      if (sortBy === "name") {
        return String(
          a.name || ""
        ).localeCompare(
          String(b.name || "")
        );
      }

      return (
        new Date(
          b.created_at || 0
        ) -
        new Date(
          a.created_at || 0
        )
      );
    });
  }, [
    products,
    search,
    appliedFilters,
    sortBy,
  ]);

  /* =========================================
     ADD TO CART
  ========================================= */

  const handleAddToCart = (
    product
  ) => {
    dispatch(addCartItem(product));
    alert(
      "Product added to cart!"
    );
  };

  /* =========================================
     LOADING
  ========================================= */

  if (loading) {
    return (
      <h2>
        Loading products...
      </h2>
    );
  }

  if (error) {
    return (
      <h2>
        Unable to load products.
      </h2>
    );
  }

  /* =========================================
     PAGE
  ========================================= */

  return (
    <div className="shop-page">

      {/* BACKDROP */}

      {filterOpen && (
        <button
          className="filter-backdrop"
          onClick={() =>
            setFilterOpen(false)
          }
          aria-label="Close filters"
        />
      )}

      {/* =====================================
          FILTER SIDEBAR
      ===================================== */}

      <aside
        className={`filters-sidebar ${
          filterOpen ? "open" : ""
        }`}
      >

        {/* HEADER */}

        <div className="filter-header">

          <h2>
            Filters
          </h2>

          <button
            className="filter-close"
            onClick={() =>
              setFilterOpen(false)
            }
          >
            ×
          </button>

        </div>

        {/* =================================
            CATEGORY
        ================================= */}

        <section className="filter-section">

          <div className="filter-title">
            <h3>
              Category
            </h3>

            <span>
              ⌃
            </span>
          </div>

          <div className="category-list">

            {categories.map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  className={`category-item ${
                    category === item
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setCategory(item)
                  }
                >

                  <span>
                    {item === "All"
                      ? "All Products"
                      : item}
                  </span>

                  <span>
                    ›
                  </span>

                </button>
              )
            )}

          </div>

        </section>

        {/* =================================
            PRICE
        ================================= */}

        <section className="filter-section">

          <div className="filter-title">

            <h3>
              Price
            </h3>

            <span>
              ⌃
            </span>

          </div>

          <div className="price-values">

            <span>
              ₹
              {minPrice.toLocaleString(
                "en-IN"
              )}
            </span>

            <span>
              ₹
              {maxPrice.toLocaleString(
                "en-IN"
              )}
            </span>

          </div>

          <div className="price-slider">

            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={minPrice}
              onChange={(e) => {
                const value =
                  Number(
                    e.target.value
                  );

                setMinPrice(
                  Math.min(
                    value,
                    maxPrice - 100
                  )
                );
              }}
            />

            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={maxPrice}
              onChange={(e) => {
                const value =
                  Number(
                    e.target.value
                  );

                setMaxPrice(
                  Math.max(
                    value,
                    minPrice + 100
                  )
                );
              }}
            />

          </div>

        </section>

   <section className="filter-section">

  <div
    className="filter-title"
    onClick={() => setShowColors((prev) => !prev)}
    style={{ cursor: "pointer" }}
  >
    <h3>Colors</h3>

    <span>
      {showColors ? "⌃" : "⌄"}
    </span>
  </div>

  {showColors && (
    <div className="color-options">

      {availableColors.map((color) => {

        const selected =
          selectedColors.some(
            (value) =>
              normalize(value) ===
              normalize(color)
          );

        return (
          <button
            key={color}
            type="button"
            title={color}
            className={`color-swatch ${
              selected ? "selected" : ""
            }`}
            style={{
              backgroundColor: getColorCode(color),
            }}
            onClick={(e) => {
              e.stopPropagation();

              toggleItem(
                setSelectedColors,
                color
              );
            }}
          >
            {selected && (
              <span>✓</span>
            )}
          </button>
        );
      })}

    </div>
  )}

</section>

        

        {/* =================================
            SIZE
        ================================= */}

        <section className="filter-section">
          <div
  className="filter-title"
  onClick={() => setShowSizes(!showSizes)}
>
  <h3>Size</h3>

  <span>
    {showSizes ? "⌃" : "⌄"}
  </span>
</div>

{showSizes && (
  <div className="size-options">

    {availableSizes.map((size) => {

      const selected =
        selectedSizes.some(
          (value) =>
            normalize(value) ===
            normalize(size)
        );

      return (
        <button
          key={size}
          type="button"
          className={`size-button ${
            selected ? "selected" : ""
          }`}
          onClick={() =>
            toggleItem(
              setSelectedSizes,
              size
            )
          }
        >
          {size}
        </button>
      );
    })}

  </div>
)}

         </section>
        {/* =================================
            DRESS STYLE
        ================================= */}

        <section className="filter-section">

          <div className="filter-title">

            <h3>
              Dress Style
            </h3>

            <span>
              ⌃
            </span>

          </div>

          <div className="style-options">

            {availableStyles.map(
              (style) => {

                const selected =
                  selectedStyles.some(
                    (value) =>
                      normalize(value) ===
                      normalize(style)
                  );

                return (
                  <label
                    key={style}
                    className="style-option"
                  >

                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() =>
                        toggleItem(
                          setSelectedStyles,
                          style
                        )
                      }
                    />

                    <span>
                      {style}
                    </span>

                  </label>
                );
              }
            )}

          </div>

        </section>

        {/* =================================
            BUTTONS
        ================================= */}

        <div className="filter-actions">

          <button
            type="button"
            className="clear-filter"
            onClick={clearFilters}
          >
            Clear All
          </button>

          <button
            type="button"
            className="apply-filter"
            onClick={applyFilters}
          >
            Apply Filter
          </button>

        </div>

      </aside>

      {/* =====================================
          SHOP CONTENT
      ===================================== */}

      <main className="shop-content">

        {/* BREADCRUMB */}

        <div className="shop-breadcrumb">

          <Link to="/">
            Home
          </Link>

          {" / "}

          <span>
            Shop
          </span>

        </div>

        {/* HEADER */}

        <div className="products-header">

          <div>

            <h1>
              Our Collection
            </h1>

            <p>
              Discover products
              you'll love.
            </p>

          </div>

          <button
            className="open-filter"
            onClick={() =>
              setFilterOpen(true)
            }
          >
            ☷ Filters
          </button>

        </div>

        {/* SEARCH */}

        <div className="product-toolbar">

          <input
            type="text"
            className="shop-search"
            placeholder="⌕ Search products..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

        {/* META */}

        <div className="products-meta">

          <span>
            Showing{" "}
            {filteredProducts.length}{" "}
            products
          </span>

          <label className="sort-control">

            Sort by:

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value
                )
              }
            >

              <option value="newest">
                Newest
              </option>

              <option value="price-low">
                Price: Low to High
              </option>

              <option value="price-high">
                Price: High to Low
              </option>

              <option value="name">
                Name
              </option>

            </select>

          </label>

        </div>

        {/* =====================================
            PRODUCTS
        ===================================== */}

        {filteredProducts.length === 0 ? (

          <div className="empty-products">

            <h3>
              No products found
            </h3>

            <p>
              Try changing your
              filters.
            </p>

            <button
              onClick={clearFilters}
            >
              Clear Filters
            </button>

          </div>

        ) : (

          <div className="product-grid">

            {filteredProducts.map(
              (product) => (

                <div
                  className="product-card"
                  key={product.id}
                >

                  <Link
                    to={`/products/${product.id}`}
                    className="product-image-link"
                  >

                    <div className="product-image-wrapper">

                      <img
                        src={product.image}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.onerror =
                            null;

                          e.currentTarget.src =
                            "https://placehold.co/400x400?text=No+Image";
                        }}
                      />

                    </div>

                  </Link>

                  <div className="product-info">

                    {product.category && (
                      <span className="product-category">
                        {product.category}
                      </span>
                    )}

                    <h3>
                      {product.name}
                    </h3>

                    {product.brand && (
                      <p className="product-brand">
                        {product.brand}
                      </p>
                    )}

                  <div className="product-rating">
  <span className="stars">
  {"★".repeat(Math.round(Number(product.average_rating || 0)))}
  {"☆".repeat(
    5 - Math.round(Number(product.average_rating || 0))
  )}
</span>

<span className="rating-number">
  {Number(product.average_rating || 0).toFixed(1)}
</span>
 
</div>

<div className="product-bottom">
  <span className="product-price">
    ₹{Number(product.price).toLocaleString("en-IN")}
  </span>
</div>

<div className="product-actions">
  <Link
    to={`/products/${product.id}`}
    className="view-button"
  >
    View Details
  </Link>
</div>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </main>

    </div>
  );
}

export default Products;
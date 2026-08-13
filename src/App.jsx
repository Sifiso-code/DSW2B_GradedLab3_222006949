import React, { useState, useEffect } from "react";
import "./App.css"; 
function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);


  const formatToRand = (price) => {
    return `R ${price.toFixed(2)}`;
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(false);

      try {
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();

        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();

    if (query === "") {
      setFilteredProducts(products);
      return;
    }

    const matches = products.filter((product) =>
      product.title.toLowerCase().includes(query)
    );

    setFilteredProducts(matches);
  }, [searchQuery, products]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <div className="product-catalog">
      <h1 className="catalog-title">Product Catalog</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="search-input"
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-button"
            onClick={handleClearSearch}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>

      {loading && <p className="status-message">Loading products...</p>}

      {!loading && error && (
        <p className="status-message error-message">
          Failed to load products. Please try again later.
        </p>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <p className="status-message">No products found.</p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="product-list">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
              <h2 className="product-title">{product.title}</h2>
              <p className="product-price">{formatToRand(product.price)}</p>
              <p className="product-category">{product.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
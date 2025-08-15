async function fetchProducts(query = "") {
  const container = document.getElementById("productsContainer");
  container.innerHTML = "<p>Loading...</p>";

  let url = "https://dummyjson.com/products";
  if (query) url = `https://dummyjson.com/products/search?q=${query}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    container.innerHTML = data.products.map(product => {
      const stockClass = product.stock > 50 ? "in-stock" : product.stock > 0 ? "low-stock" : "out-stock";
      const stars = "★".repeat(Math.round(product.rating)) + "☆".repeat(5 - Math.round(product.rating));

      return `
        <div class="product-card">
          <span class="discount-badge">-${product.discountPercentage}%</span>
          <img src="${product.thumbnail}" alt="${product.title}">
          <div class="product-card-content">
            <span class="category-tag">${product.category}</span>
            <h3>${product.title}</h3>
            <p class="price">$${product.price}</p>
            <p class="rating">${stars}</p>
            <p class="stock ${stockClass}">
              ${product.stock > 50 ? "In Stock" : product.stock > 0 ? "Low Stock" : "Out of Stock"}
            </p>
            <button>Buy Now</button>
          </div>
        </div>
      `;
    }).join("");
  } catch (err) {
    container.innerHTML = `<p style="color:red;">Error loading products!</p>`;
  }
}

// Initial load
fetchProducts();

// Search functionality
document.getElementById("searchInput").addEventListener("input", (e) => {
  fetchProducts(e.target.value);
});

const products = [
  { name: "Mobile", price: 10000, category: "electronics" },
  { name: "T-Shirt", price: 500, category: "fashion" },
  { name: "Laptop", price: 50000, category: "electronics" },
];

const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search");
const checkboxes = document.querySelectorAll("aside input[type='checkbox']");

function displayProducts(items) {
  grid.innerHTML = "";
  items.forEach(p => {
    grid.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button>Add to Cart</button>
      </div>
    `;
  });
}

function filterProducts() {
  let value = searchInput.value.toLowerCase();

  let selectedCategories = [];
  checkboxes.forEach(cb => {
    if (cb.checked) selectedCategories.push(cb.value);
  });

  let filtered = products.filter(p => {
    let matchSearch = p.name.toLowerCase().includes(value);
    let matchCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
    return matchSearch && matchCategory;
  });

  displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
checkboxes.forEach(cb => cb.addEventListener("change", filterProducts));

displayProducts(products);
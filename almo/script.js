// Wait until page is ready
document.addEventListener("DOMContentLoaded", function() {

  // ---------- VARIABLES ----------
  let cartCount = 0;
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const addCartButtons = document.querySelectorAll(".add-cart");
  const cartDisplay = document.getElementById("cartCount");
  const searchInput = document.getElementById("search");
  const productList = document.getElementById("productList");

  // ---------- ADD TO CART ----------
  addCartButtons.forEach(button => {
    button.addEventListener("click", function() {
      cartCount++;
      cartDisplay.textContent = cartCount;
      button.textContent = "Added ✓";
      button.style.background = "#28a745";

      setTimeout(() => {
        button.textContent = "Add to Cart";
        button.style.background = "#ff9900";
      }, 1500);
    });
  });

  // ---------- FAVORITE SYSTEM ----------
  function createFavoriteButton(productElement) {
    const favBtn = document.createElement("button");
    favBtn.className = "fav-btn";
    favBtn.innerHTML = favorites.includes(productElement.querySelector("h3").textContent)
      ? "❤️"
      : "🤍";
    favBtn.style.marginLeft = "10px";
    favBtn.style.border = "none";
    favBtn.style.background = "transparent";
    favBtn.style.cursor = "pointer";
    favBtn.style.fontSize = "20px";

    favBtn.addEventListener("click", function() {
      const productName = productElement.querySelector("h3").textContent;

      if (favorites.includes(productName)) {
        favorites = favorites.filter(fav => fav !== productName);
        favBtn.innerHTML = "🤍";
      } else {
        favorites.push(productName);
        favBtn.innerHTML = "❤️";
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
    });

    productElement.appendChild(favBtn);
  }

  // Add favorite button to all products
  const allProducts = document.querySelectorAll(".product");
  allProducts.forEach(p => createFavoriteButton(p));

  // ---------- SEARCH FUNCTION ----------
  searchInput.addEventListener("keyup", function() {
    const searchValue = searchInput.value.toLowerCase();

    allProducts.forEach(product => {
      const name = product.querySelector("h3").textContent.toLowerCase();
      if (name.includes(searchValue)) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });

  // ---------- SMOOTH SCROLL TO TOP ----------
  const scrollBtn = document.createElement("button");
  scrollBtn.textContent = "⬆️ Top";
  scrollBtn.style.position = "fixed";
  scrollBtn.style.bottom = "20px";
  scrollBtn.style.right = "20px";
  scrollBtn.style.background = "#232f3e";
  scrollBtn.style.color = "white";
  scrollBtn.style.border = "none";
  scrollBtn.style.borderRadius = "8px";
  scrollBtn.style.padding = "10px 14px";
  scrollBtn.style.cursor = "pointer";
  scrollBtn.style.display = "none";
  scrollBtn.style.fontWeight = "600";
  document.body.appendChild(scrollBtn);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------- LOAD FAVORITES ----------
  console.log("Your favorite items:", favorites);

});

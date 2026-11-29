// =============================================================
// Pokebook Marketplace - search.js
// Shows the search results on search.html?q=...
// The server looks for the words in BOTH the product title
// and the item type, so "plush" finds every plush.
// (The product cards come from product-card.js)
// =============================================================

// Step 1: get the search words from the URL (search.html?q=plush)
const params = new URLSearchParams(window.location.search);
const searchText = (params.get("q") || "").trim();

// Shows a message in the "status" line (or hides it if empty)
function showStatus(message) {
  const status = document.getElementById("status");
  status.textContent = message;
  status.hidden = (message === "");
}

// Step 3: put the results on the page
function showResults(results) {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  results.forEach(function (row) {
    const product = {
      itemId: row.ID,
      vendorId: row.VendorID,
      name: row.Name,
      vendor: row.Vendor,
      price: row.Price,
      stock: row.Stock,
      photo: row.Photo
    };
    // true = show "Sold by", since results come from many vendors
    grid.appendChild(createProductCard(product, true));
  });

  if (results.length === 0) {
    showStatus("No products match \"" + searchText +
               "\". Try a product type like plush, card or rug.");
  } else if (results.length === 1) {
    showStatus("1 product found");
  } else {
    showStatus(results.length + " products found");
  }
}

// Step 2: ask the back end for matching products
function loadResults() {
  if (searchText === "") {
    document.getElementById("page-title").textContent = "Search";
    showStatus("Type a product name or type in the search bar above.");
    return;
  }

  document.getElementById("page-title").textContent =
    "Results for \"" + searchText + "\"";
  document.title = searchText + " | Pokebook Marketplace";

  // encodeURIComponent makes spaces and symbols safe in a URL
  fetch("/api/search?q=" + encodeURIComponent(searchText))
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Something went wrong with the search.");
      }
      return response.json();
    })
    .then(function (results) {
      showResults(results);
    })
    .catch(function (err) {
      showStatus(err.message);
    });
}

loadResults();
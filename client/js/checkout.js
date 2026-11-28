// Turns 9.99 into "$9.99"
function formatPrice(price) {
  return "$" + Number(price).toFixed(2);
}

// Shows a message in the "status" line, with an optional link
function showStatus(text, linkText, linkHref) {
  const status = document.getElementById("status");
  status.textContent = text + " ";
  if (linkText) {
    const link = document.createElement("a");
    link.href = linkHref;
    link.textContent = linkText;
    status.appendChild(link);
  }
  status.hidden = false;
}

// Makes one row of the order summary
function createSummaryRow(line) {
  const row = document.createElement("div");
  row.className = "summary-row";

  const info = document.createElement("div");

  const name = document.createElement("p");
  name.className = "summary-name";
  name.textContent = line.name + " \u00d7 " + line.quantity;   // \u00d7 is the × sign

  const vendor = document.createElement("p");
  vendor.className = "summary-vendor";
  vendor.textContent = "Sold by " + line.vendor;

  info.appendChild(name);
  info.appendChild(vendor);

  const price = document.createElement("span");
  price.className = "summary-price";
  price.textContent = formatPrice(line.price * line.quantity);

  row.appendChild(info);
  row.appendChild(price);
  return row;
}

// Fills in the address and the order summary
function showCheckout(customer, cart) {
  document.getElementById("ship-name").textContent = customer.UserName;
  document.getElementById("ship-address").textContent = customer.Address;
  document.getElementById("ship-email").textContent = customer.Email;

  const list = document.getElementById("summary-list");
  list.innerHTML = "";
  cart.forEach(function (line) {
    list.appendChild(createSummaryRow(line));
  });
  document.getElementById("summary-total").textContent = formatPrice(getCartTotal());

  document.getElementById("status").hidden = true;
  document.getElementById("checkout-content").hidden = false;
}

// Sends the order to the server
async function placeOrder(customerId) {
  const button = document.getElementById("place-order");
  const error = document.getElementById("order-error");
  button.disabled = true;                 // no double orders
  button.textContent = "Placing order...";
  error.hidden = true;

  // The server only needs which listing and how many.
  // (It looks up the real prices itself.)
  const items = getCart().map(function (line) {
    return { listingId: line.itemId, quantity: line.quantity };
  });

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerId: Number(customerId), items: items })
    });
    const data = await response.json();

    if (!response.ok) {
      error.textContent = data.error;
      error.hidden = false;
      button.disabled = false;
      button.textContent = "Place order";
      return;
    }

    // Success: empty the cart and show the thank-you message
    saveCart([]);
    document.getElementById("confirm-number").textContent = "#" + data.orderId;
    document.getElementById("confirm-total").textContent = formatPrice(data.total);
    document.getElementById("checkout-content").hidden = true;
    document.getElementById("confirmation").hidden = false;
  } catch (err) {
    console.error(err);
    error.textContent = "Couldn't reach the server. Is it running?";
    error.hidden = false;
    button.disabled = false;
    button.textContent = "Place order";
  }
}

// Runs when the page opens
async function loadCheckout() {
  let customerId = null;
  try {
    customerId = localStorage.getItem("customerId");
  } catch (err) {}

  // Not logged in
  if (!customerId) {
    showStatus("Please log in to check out.", "Log in", "index.html");
    return;
  }

  // Nothing to buy
  const cart = getCart();
  if (cart.length === 0) {
    showStatus("Your cart is empty.", "Go shopping", "main.html");
    return;
  }

  try {
    const response = await fetch("/api/customers/" + customerId);
    if (!response.ok) {
      showStatus("We couldn't find your account. Please log in again.", "Log in", "index.html");
      return;
    }
    const customer = await response.json();
    showCheckout(customer, cart);
  } catch (err) {
    console.error(err);
    showStatus("Couldn't reach the server. Is it running?");
    return;
  }

  document.getElementById("place-order").addEventListener("click", function () {
    placeOrder(customerId);
  });
}

loadCheckout();
// this is for top bar of every page (its universal)
function setupHeader() {
  const accountButton = document.getElementById("account-button");
  const accountMenu = document.getElementById("account-menu");
  const logoutButton = document.getElementById("logout-button");

  if (!accountButton) return;

  // show who's logged in (saved by the login code)
  let username = "Trainer";
  try {
    username = localStorage.getItem("loggedInUser") || "Trainer";
  } catch (err) {}

  document.getElementById("account-name").textContent = username;
  document.getElementById("account-initial").textContent =
    username.charAt(0).toUpperCase();

  // opens or closes the menu
  function setMenuOpen(open) {
    accountMenu.hidden = !open;
    accountButton.setAttribute("aria-expanded", open);
  }

  accountButton.addEventListener("click", function (event) {
    event.stopPropagation();          // so the click below doesn't close it right away
    setMenuOpen(accountMenu.hidden);
  });

  document.addEventListener("click", function () {
    setMenuOpen(false);
  });

  // press ESC: close it
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenuOpen(false);
  });

  // log out: forget who's logged in, go back to the login page
  logoutButton.addEventListener("click", function () {
    try {
      localStorage.removeItem("loggedInUser");
      localStorage.removeItem("customerId");
      localStorage.removeItem("userRole");
    } catch (err) {}
    window.location.href = "index.html";
  });
}

setupHeader();

// Keeps the search words in the search box
function fillSearchBox() {
  const input = document.getElementById("search-input");
  if (!input) return;
  const words = new URLSearchParams(window.location.search).get("q");
  if (words && window.location.pathname.endsWith("search.html")) {
    input.value = words;
  }
}

fillSearchBox();
// Shows a message under the form (red for errors, green for success)
function showMessage(text, isError) {
  const message = document.getElementById("message");
  message.textContent = text;
  message.classList.toggle("error", isError);
  message.classList.toggle("success", !isError);
  message.hidden = false;
}

// Sends data to the server and gives back { ok, data }
async function sendToServer(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await response.json();
  return { ok: response.ok, data: data };
}


// ------------- SIGN UP -------------

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();               // don't reload the page

    const button = signupForm.querySelector("button");
    button.disabled = true;               // no double clicks

    try {
      const result = await sendToServer("/api/signup", {
        username: document.getElementById("username").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
        address: document.getElementById("address").value.trim()
      });

      if (result.ok) {
        showMessage("Account created! Taking you to the login page...", false);
        signupForm.reset();
        setTimeout(function () {
          window.location.href = "index.html";
        }, 1500);
      } else {
        showMessage(result.data.error, true);
        button.disabled = false;
      }
    } catch (err) {
      console.error(err);
      showMessage("Couldn't reach the server. Is it running?", true);
      button.disabled = false;
    }
  });
}


// ------------- LOG IN -------------

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const button = loginForm.querySelector("button");
    button.disabled = true;

    try {
      const result = await sendToServer("/api/login", {
        username: document.getElementById("username").value.trim(),
        password: document.getElementById("password").value
      });

      if (result.ok) {
        // Remember who's logged in
        localStorage.setItem("loggedInUser", result.data.username);
        localStorage.setItem("customerId", result.data.id);
        window.location.href = "main.html";
      } else {
        showMessage(result.data.error, true);
        button.disabled = false;
      }
    } catch (err) {
      console.error(err);
      showMessage("Couldn't reach the server. Is it running?", true);
      button.disabled = false;
    }
  });
}
require("dotenv").config();               // reads the .env file
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");
const crypto = require("crypto");
const util = require("util");

// pbkdf2 with "await" support (used for hashing passwords)
const pbkdf2 = util.promisify(crypto.pbkdf2);

const app = express();
const PORT = 3000;

// Connection to the MySQL database.
// The login info comes from the .env file, so the password
// never gets pushed to GitHub.
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// lets routes read JSON that the browser sends (sign-up, login, orders)
app.use(express.json());

// Job 1: send the website (main.html, css, js, images...)
app.use(express.static(path.join(__dirname, "..", "client")));


// List all markets
// Example: /api/markets
app.get("/api/markets", async (req, res) => {
  try {
    const [markets] = await db.query(
      "SELECT ID, Name FROM Market ORDER BY ID"
    );
    res.json(markets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});


// One market: its name, its vendors, and its in-stock products
// Example: /api/markets/1
app.get("/api/markets/:id", async (req, res) => {
  const marketId = req.params.id;

  try {
    const [marketRows] = await db.query(
      "SELECT ID, Name FROM Market WHERE ID = ?",
      [marketId]
    );

    // No market with that ID
    if (marketRows.length === 0) {
      return res.status(404).json({ error: "Market not found" });
    }

    const [vendors] = await db.query(
      "SELECT ID, Name FROM Vendor WHERE MarketID = ? ORDER BY Name",
      [marketId]
    );

    // In-stock listings from every vendor in this market
    const [products] = await db.query(
      `SELECT VendorSells.ID, VendorSells.ItemID,
              VendorSells.Title AS Name, VendorSells.Price,
              VendorSells.Description, VendorSells.Stock,
              VendorSells.Photo,
              Vendor.ID AS VendorID, Vendor.Name AS Vendor
       FROM Vendor
       JOIN VendorSells ON VendorSells.VendorID = Vendor.ID
       WHERE Vendor.MarketID = ?
         AND VendorSells.Stock > 0
       ORDER BY VendorSells.Title`,
      [marketId]
    );

    res.json({
      id: marketRows[0].ID,
      name: marketRows[0].Name,
      vendors: vendors,
      products: products
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});


// One vendor: its name, its market, and everything it sells
// Example: /api/vendors/1
app.get("/api/vendors/:id", async (req, res) => {
  const vendorId = req.params.id;

  try {
    const [vendorRows] = await db.query(
      `SELECT Vendor.ID, Vendor.Name, Market.ID AS MarketID,
              Market.Name AS Market
       FROM Vendor
       JOIN Market ON Market.ID = Vendor.MarketID
       WHERE Vendor.ID = ?`,
      [vendorId]
    );

    if (vendorRows.length === 0) {
      return res.status(404).json({ error: "Vendor not found" });
    }

    // All of this vendor's listings (sold-out ones too)
    const [products] = await db.query(
      `SELECT VendorSells.ID, VendorSells.ItemID,
              VendorSells.Title AS Name, VendorSells.Price,
              VendorSells.Description, VendorSells.Stock,
              VendorSells.Photo
       FROM VendorSells
       WHERE VendorSells.VendorID = ?
       ORDER BY VendorSells.Title`,
      [vendorId]
    );

    res.json({
      id: vendorRows[0].ID,
      name: vendorRows[0].Name,
      marketId: vendorRows[0].MarketID,
      market: vendorRows[0].Market,
      products: products
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});


// Search products by name
// Example: /api/search?q=plush
app.get("/api/search", async (req, res) => {
  const search = req.query.q || "";

  try {
    // Finds listings whose title OR item type matches,
    // so "plush" finds every plush, whatever its title is
    const [products] = await db.query(
      `SELECT VendorSells.ID, VendorSells.ItemID,
              VendorSells.Title AS Name, VendorSells.Price,
              VendorSells.Stock, VendorSells.Photo,
              Vendor.ID AS VendorID, Vendor.Name AS Vendor,
              Market.Name AS Market
       FROM VendorSells
       JOIN Item ON Item.ID = VendorSells.ItemID
       JOIN Vendor ON Vendor.ID = VendorSells.VendorID
       JOIN Market ON Market.ID = Vendor.MarketID
       WHERE (VendorSells.Title LIKE ? OR Item.Name LIKE ?)
         AND VendorSells.Stock > 0
       ORDER BY VendorSells.Price`,
      ["%" + search + "%", "%" + search + "%"]
    );
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});


async function hashPassword(password, salt) {
  const hash = await pbkdf2(password, salt, 100000, 32, "sha256");
  return hash.toString("hex");
}

// Sign up: creates a new row in Customer
// The browser sends: { username, email, password, address }
app.post("/api/signup", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  const address = String(req.body.address || "").trim();

  // Check the input first (sizes match the Customer table)
  if (!username || !email || !password || !address) {
    return res.status(400).json({ error: "Please fill in every box." });
  }
  if (username.length > 30) {
    return res.status(400).json({ error: "Username can be at most 30 characters." });
  }
  if (email.length > 50 || !email.includes("@")) {
    return res.status(400).json({ error: "Please enter a valid email." });
  }
  if (address.length > 50) {
    return res.status(400).json({ error: "Address can be at most 50 characters." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password needs at least 6 characters." });
  }

  try {
    // Is the username or email already used?
    const [taken] = await db.query(
      "SELECT UserName, Email FROM Customer WHERE UserName = ? OR Email = ?",
      [username, email]
    );
    if (taken.length > 0) {
      const sameName = taken.some(
        (row) => row.UserName.toLowerCase() === username.toLowerCase()
      );
      return res.status(409).json({
        error: sameName ? "Username is already taken!" : "Email is already registered!"
      });
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = await hashPassword(password, salt);

    const [result] = await db.query(
      `INSERT INTO Customer (UserName, Email, Password, Salt, Address)
       VALUES (?, ?, ?, ?, ?)`,
      [username, email, passwordHash, salt, address]
    );

    res.status(201).json({ id: result.insertId, username: username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});


// Log in: checks the username and password
// The browser sends: { username, password }
app.post("/api/login", async (req, res) => {
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");

  // Same message for "no such user" and "wrong password",
  // so nobody can use the login page to find out which usernames exist
  const wrong = { error: "Wrong username or password." };

  if (!username || !password) {
    return res.status(400).json({ error: "Please enter your username and password." });
  }

  try {
    const [rows] = await db.query(
      "SELECT ID, UserName, Password, Salt FROM Customer WHERE UserName = ?",
      [username]
    );
    if (rows.length === 0) {
      return res.status(401).json(wrong);
    }

    const customer = rows[0];
    const attempt = await hashPassword(password, customer.Salt);

    // timingSafeEqual compares the two hashes safely
    const same = crypto.timingSafeEqual(
      Buffer.from(attempt, "hex"),
      Buffer.from(customer.Password, "hex")
    );
    if (!same) {
      return res.status(401).json(wrong);
    }

    res.json({ id: customer.ID, username: customer.UserName });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});


// One customer's public info (used by checkout for the address)
// Example: /api/customers/1
app.get("/api/customers/:id", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT ID, UserName, Email, Address FROM Customer WHERE ID = ?",
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});


app.post("/api/orders", async (req, res) => {
  const customerId = Number(req.body.customerId);
  const items = Array.isArray(req.body.items) ? req.body.items : [];

  if (!customerId) {
    return res.status(401).json({ error: "Please log in before checking out." });
  }
  if (items.length === 0) {
    return res.status(400).json({ error: "Your cart is empty." });
  }

  // Add up quantities per listing (in case the same listing shows up twice)
  const quantities = {};
  for (const item of items) {
    const listingId = Number(item.listingId);
    const quantity = Number(item.quantity);
    if (!Number.isInteger(listingId) || !Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: "Something is wrong with the cart." });
    }
    quantities[listingId] = (quantities[listingId] || 0) + quantity;
  }

  // One connection for the whole transaction
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    // Does the customer exist?
    const [customers] = await conn.query(
      "SELECT ID FROM Customer WHERE ID = ?",
      [customerId]
    );
    if (customers.length === 0) {
      await conn.rollback();
      return res.status(401).json({ error: "Please log in again." });
    }

    // Look up each listing's real price and stock
    const lines = [];
    let total = 0;

    for (const id of Object.keys(quantities)) {
      const [rows] = await conn.query(
        "SELECT ID, Title, Price, Stock FROM VendorSells WHERE ID = ? FOR UPDATE",
        [id]
      );
      if (rows.length === 0) {
        await conn.rollback();
        return res.status(409).json({ error: "An item in your cart isn't for sale anymore." });
      }

      const listing = rows[0];
      const quantity = quantities[id];
      if (listing.Stock < quantity) {
        await conn.rollback();
        return res.status(409).json({
          error: "Only " + listing.Stock + " left of \"" + listing.Title +
                 "\". Please lower the amount in your cart."
        });
      }

      const price = Number(listing.Price);
      lines.push({ id: listing.ID, quantity: quantity, price: price });
      total += price * quantity;
    }

    total = Math.round(total * 100) / 100;   // round to cents

    const [orderResult] = await conn.query(
      "INSERT INTO CustomerOrder (CustomerID, TotalPrice) VALUES (?, ?)",
      [customerId, total]
    );
    const orderId = orderResult.insertId;

    for (const line of lines) {
      await conn.query(
        `INSERT INTO OrderItem (OrderID, VendorSellsID, QUANTITY, ItemPrice)
         VALUES (?, ?, ?, ?)`,
        [orderId, line.id, line.quantity, line.price]
      );

      await conn.query(
        "UPDATE VendorSells SET Stock = Stock - ? WHERE ID = ?",
        [line.quantity, line.id]
      );
    }

    await conn.commit();
    res.status(201).json({ orderId: orderId, total: total });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ error: "Database error" });
  } finally {
    conn.release();
  }
});


// start the server
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT + "/main.html");
});
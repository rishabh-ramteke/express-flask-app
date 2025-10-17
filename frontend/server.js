// Import the necessary modules
const express = require("express");
const path = require("path");

// Initialize the Express application
const app = express();
const PORT = 3000; // The port our frontend service will run on

// ---- CORE LOGIC ----
// This single line is the most important part of this server.
// It configures Express to serve static files from the 'public' directory.
// When a user visits http://localhost:3000, Express looks for 'index.html'
// inside the 'public' folder and sends it to the browser.
app.use(express.static(path.join(__dirname, "public")));

// Start the server
app.listen(PORT, () => {
  console.log(`Frontend server is running on http://localhost:${PORT}`);
});

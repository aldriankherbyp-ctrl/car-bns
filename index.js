const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.send("<h1>Budol Hub</h1><p>Welcome to the Budol Hub!</p>");
});
app.listen(PORT, () => {
  console.log("Budol Hub at http://localhost:" + PORT);
});

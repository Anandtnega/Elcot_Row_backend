const express = require("express");
const app = express();
const axios = require('axios');
app.use(express.json());
const dotenv = require("dotenv");
const path = require("path");
const productRoutes = require("./routes/productRoutes");
const encryptionRoutes = require("./routes/encryptionRoutes");
dotenv.config({ path: path.join(__dirname, "config", "config.env") });

app.use("/api/v1/", productRoutes);
app.use("/api/v1/", encryptionRoutes);

const ulbRoutes = require("./routes/ulbRoutes");
app.use("/api/v1", ulbRoutes);
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

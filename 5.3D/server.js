const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const PORT = 3000;
const MONGO_URI = "mongodb://localhost:27017/booksDB";

const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// Book routes adding prefix path
const booksRoutes = require("./routes/books.routes");
app.use("/api/books", booksRoutes);

// 404 and error handlers
app.use("/", (req, res) => res.status(404).json({ message: "Not found" }));
app.use("/", (err, _req, res, _next) => {
  // Broken JSON
  if (err.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ statusCode: 400, data: null, message: "Invalid JSON" });
  }
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

// Connect to MongoDB, then start the server
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB");
    await mongoose.model("Book").syncIndexes(); // creates the unique index on id
    app.listen(PORT, () =>
      console.log(`Server is running at http://localhost:${PORT}`),
    );
  })
  .catch((err) => console.error("MongoDB connection error:", err));

const express = require("express");
const mongoose = require("mongoose");
const Recipe = require("./models/Recipe");

const app = express();
const port = process.env.PORT || 3000;

const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/recipesDB";

// Express
app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Available fields
const ALLOWED_FIELDS = ["recipeName", "imageUrl", "linkText", "summary", "cookTime", "servings"];

const pickAllowedFields = (body) => {
    const cleaned = {};
    ALLOWED_FIELDS.forEach((field) => {
        if (body[field] !== undefined && body[field] !== "") {
            cleaned[field] = body[field];
        }
    });
    return cleaned;
};

// GET all recipes API
app.get("/api/recipes", async (req, res) => {
    try {
        const recipes = await Recipe.find({}).sort({ createdAt: -1 });
        res.json({ statusCode: 200, data: recipes, message: "Success" });
    } catch (err) {
        res.status(500).json({ statusCode: 500, message: err.message });
    }
});

// GET a single recipe by id API
app.get("/api/recipes/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ statusCode: 400, message: "Invalid recipe id" });
    }
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) {
            return res.status(404).json({ statusCode: 404, message: "Recipe not found" });
        }
        res.json({ statusCode: 200, data: recipe, message: "Success" });
    } catch (err) {
        res.status(500).json({ statusCode: 500, message: err.message });
    }
});

// POST recipe API (Adding a new recipe)
app.post("/api/recipes", async (req, res) => {
    try {
        const newRecipe = new Recipe(pickAllowedFields(req.body));
        await newRecipe.save();
        res.status(201).json({
            statusCode: 201,
            data: newRecipe,
            message: "Recipe created successfully"
        });
    } catch (err) {
        res.status(400).json({ statusCode: 400, message: err.message });
    }
});

// PUT API (update an existing recipe)
app.put("/api/recipes/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ statusCode: 400, message: "Invalid recipe id" });
    }
    try {
        const updatedRecipe = await Recipe.findOneAndUpdate(
            { _id: req.params.id },
            { $set: pickAllowedFields(req.body) },
            { runValidators: true, returnDocument: "after" }
        );
        if (!updatedRecipe) {
            return res.status(404).json({ statusCode: 404, message: "Recipe not found" });
        }
        res.json({ statusCode: 200, data: updatedRecipe, message: "Recipe updated" });
    } catch (err) {
        res.status(400).json({ statusCode: 400, message: err.message });
    }
});

// DELETE a recipe
app.delete("/api/recipes/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ statusCode: 400, message: "Invalid recipe id" });
    }
    try {
        const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);
        if (!deletedRecipe) {
            return res.status(404).json({ statusCode: 404, message: "Recipe not found" });
        }
        res.json({ statusCode: 200, data: deletedRecipe, message: "Recipe deleted" });
    } catch (err) {
        res.status(500).json({ statusCode: 500, message: err.message });
    }
});

mongoose.connection.on("connected", () => {
    console.log("Connected to MongoDB database: " + mongoose.connection.name);
});

// Initial connection
mongoose
    .connect(mongoUri)
    .then(() => {
        app.listen(port, () => {
            console.log("App running at http://localhost:" + port);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection error: " + err.message);
        process.exit(1);
    });

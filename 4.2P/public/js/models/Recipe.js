const mongoose = require("mongoose");

// Schema for one recipe document in the "recipes" collection.
// Validation rules live here so every write (seed, POST, PUT) is checked.
const RecipeSchema = new mongoose.Schema(
    {
        recipeName: {
            type: String,
            required: [true, "Recipe name is required"],
            trim: true,
            minlength: [3, "Recipe name must be at least 3 characters"],
            maxlength: [80, "Recipe name must be under 80 characters"]
        },
        imageUrl: {
            type: String,
            required: [true, "An image URL is required"],
            trim: true
        },
        linkText: {
            type: String,
            trim: true,
            default: function () {
                return "About " + this.recipeName;
            }
        },
        summary: {
            type: String,
            required: [true, "A short description is required"],
            trim: true,
            maxlength: [500, "Description must be 500 characters or less"]
        },
        cookTime: {
            type: Number,
            required: [true, "Cook time is required"],
            min: [1, "Cook time must be at least 1 minute"],
            max: [1440, "Cook time must be under 24 hours"]
        },
        servings: {
            type: Number,
            min: [1, "Servings must be at least 1"],
            default: 2
        }
    },
    { timestamps: true } // adds createdAt / updatedAt automatically
);

module.exports = mongoose.model("Recipe", RecipeSchema);

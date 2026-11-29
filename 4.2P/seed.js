const mongoose = require("mongoose");
const Recipe = require("./models/Recipe");

// Local MongoDB
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/recipesDB";


const starterRecipes = [
    {
        recipeName: "Butter Chicken",
        imageUrl: "images/butter-chicken.jpg",
        linkText: "About Butter Chicken",
        summary: "Creamy tomato curry with tender chicken.",
        cookTime: 45,
        servings: 4
    },
    {
        recipeName: "Margherita Pizza",
        imageUrl: "images/pizza.jpg",
        linkText: "About Margherita Pizza",
        summary: "Thin crust, fresh mozzarella, basil and San Marzano tomato sauce.",
        cookTime: 25,
        servings: 2
    },
    {
        recipeName: "Pancake Stack",
        imageUrl: "images/pancakes.jpg",
        linkText: "About Pancakes",
        summary: "Fluffy buttermilk pancakes with maple syrup and berries.",
        cookTime: 20,
        servings: 3
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(mongoUri);
        console.log("Connected to " + mongoose.connection.name);

        await Recipe.deleteMany({});
        const inserted = await Recipe.insertMany(starterRecipes);
        console.log(inserted.length + " recipes inserted");
    } catch (err) {
        console.error("Seeding failed: " + err.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedDatabase();

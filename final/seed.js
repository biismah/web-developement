
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [

    {
        name: "Lip Butter Balm",
        price: 4500,
        category: "Lip Care",
        image: "lipcream.jpg",
        description: "A nourishing lip balm made with shea and murumuru butter.",
        stock: 10
    },

    {
        name: "Lip Butter Balm Minis",
        price: 6000,
        category: "Lip Care",
        image: "minilip.jpg",
        description: "Mini lip balms for soft and moisturized lips on the go.",
        stock: 10
    },

    {
        name: "The Jet Lag Essential Kit",
        price: 9000,
        category: "Beauty Kits",
        image: "jetlag.jpg",
        description: "A skincare essentials kit for your everyday routine.",
        stock: 10
    },

    {
        name: "Petal Lip Oil",
        price: 2500,
        category: "Lip Care",
        image: "lipoil.jpg",
        description: "A lightweight lip oil that gives lips a soft shine.",
        stock: 10
    },

    {
        name: "Soft Sunday Body Cream",
        price: 5500,
        category: "Body Care",
        image: "cream.jpg",
        description: "A rich body cream that leaves skin feeling soft.",
        stock: 10
    },

    {
        name: "Everyday Lip Stain",
        price: 2000,
        category: "Lip Care",
        image: "lipstain.jpg",
        description: "A lightweight lip stain for a natural everyday look.",
        stock: 10
    },

    {
        name: "Hydrating Moisturizer",
        price: 3500,
        category: "Skincare",
        image: "hydrating.jpg",
        description: "A daily moisturizer for hydrated and comfortable skin.",
        stock: 10
    },

    {
        name: "Essential Lip Kit",
        price: 6500,
        category: "Beauty Kits",
        image: "essenlip.jpg",
        description: "A collection of lip essentials for your beauty routine.",
        stock: 10
    },

    {
        name: "Daily Lip Care Set",
        price: 4800,
        category: "Lip Care",
        image: "lipcream.jpg",
        description: "A simple lip care set for everyday use.",
        stock: 10
    },

    {
        name: "Hydration Beauty Set",
        price: 7500,
        category: "Beauty Kits",
        image: "hydrating.jpg",
        description: "A collection of hydration essentials for daily skincare.",
        stock: 10
    },

    {
        name: "Soft Skin Body Care",
        price: 5200,
        category: "Body Care",
        image: "cream.jpg",
        description: "An everyday body care essential for soft skin.",
        stock: 10
    }

];

const seedDatabase = async () => {

    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Connected to MongoDB");

        await Product.deleteMany({});

        await Product.insertMany(products);

        console.log(`${products.length} products inserted successfully`);

    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedDatabase();

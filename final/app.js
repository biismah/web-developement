
require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const pageRoutes = require("./routes/pageRoutes");

const app = express();

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", pageRoutes);

// Catch-all 404 middleware
app.use((req, res) => {
    res.status(404).render("404", {
        message: "Page not found"
    });
});

// Error handling middleware (must be last)
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).render("500");
});

// Start server after database connection
const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error.message);
    });

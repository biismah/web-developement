
require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");

const connectDB = require("./config/db");
const pageRoutes = require("./routes/pageRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();
app.use('/cart', cartRoutes);

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files and form data
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 1000
    }
}));

// Flash messages
app.use(flash());

// Make flash messages available in EJS
app.use((req, res, next) => {
    res.locals.successMessages = req.flash("success");
    res.locals.errorMessages = req.flash("error");
    next();
});

// Routes
app.use("/", pageRoutes);
app.use("/", cartRoutes);

// Catch-all 404
app.use((req, res) => {
    res.status(404).render("404", {
        message: "Page not found"
    });
});

// Error handler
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

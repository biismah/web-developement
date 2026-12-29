require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");

const connectDB = require("./config/db");
const pageRoutes = require("./routes/pageRoutes");
const cartRoutes = require("./routes/cartRoutes");
const requestLogger = require("./middleware/requestLogger");

const app = express();

// Task 1: EJS and static files
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Task 4: Session must be configured before flash and routes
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
app.use(flash());

// Task 7: Shared cart count and one-time flash messages
app.use((req, res, next) => {
    const cart = req.session.cart || [];
    res.locals.cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
    res.locals.flash = {
        success: req.flash("success"),
        error: req.flash("error")
    };
    next();
});

// Task 7: Custom request logger
app.use(requestLogger);

// Application routes
app.use("/", pageRoutes);
app.use("/", cartRoutes);

// Task 3: Catch-all 404 (after all routes)
app.use((req, res) => {
    res.status(404).render("404", { message: "Page not found" });
});

// Task 3: Error handler must be last
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render("500");
});

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    });

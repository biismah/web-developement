
const express = require("express");
const path = require("path");

const pageRoutes = require("./routes/pageRoutes");

const app = express();

// EJS ko view engine set karna
app.set("view engine", "ejs");

// Views folder ka path
app.set("views", path.join(__dirname, "views"));

// Public folder se CSS aur images serve karna
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", pageRoutes);

// Server start
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

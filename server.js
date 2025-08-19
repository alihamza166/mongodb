const express = require("express");
const path = require("path");

const app = express();

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Custom middleware to check working hours
function workingHoursMiddleware(req, res, next) {
    const now = new Date();
    const day = now.getDay(); // Sunday=0, Monday=1, ...
    const hour = now.getHours();

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        next();
    } else {
        res.send("<h1>Sorry, our website is only available Monday–Friday, 9:00–17:00</h1>");
    }
}

app.use(workingHoursMiddleware);

// Routes
app.get("/", (req, res) => {
    res.render("home");
});

app.get("/services", (req, res) => {
    res.render("services");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

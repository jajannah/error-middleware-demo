const express = require("express");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = 3000;

app.use(express.json());

// Success route
app.get("/success", function (req, res) {
    res.json({
        success: true,
        message: "Route working successfully!"
    });
});

// Error route
app.get("/error", function (req, res, next) {
    next(new Error("Intentional test error."));
});

// Custom error route
app.get("/custom-error", function (req, res, next) {
    const err = new Error("Custom bad request error.");
    err.status = 400;
    next(err);
});

// 404 route
app.use(function (req, res, next) {
    const err = new Error("Route not found.");
    err.status = 404;
    next(err);
});

// Error middleware
app.use(errorHandler);

// Start server
app.listen(PORT, function () {
    console.log("Server running on http://localhost:3000");
});
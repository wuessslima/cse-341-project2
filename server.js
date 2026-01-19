const express = require("express");
const dotenv = require("dotenv");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const { connectDB } = require("./config/database");

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Swagger documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/swagger.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

console.log("Starting server...");

// Connect to database and start server
connectDB()
  .then(() => {
    console.log("Database connected, loading routes...");
    console.log("📚 Swagger documentation available at /api-docs");

    // Routes
    app.use("/api/users", require("./routes/users"));
    app.use("/api/projects", require("./routes/projects"));
    console.log("Routes loaded successfully");

    // Error handling middleware
    app.use((err, req, res, next) => {
      console.error("Error:", err.message);
      res.status(err.status || 500).json({
        message: err.message || "Internal Server Error",
        status: err.status || 500,
      });
    });

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({
        message: "Route not found",
        status: 404,
      });
    });

    const PORT = process.env.PORT || 3000;

    const server = app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });

    server.on("error", (err) => {
      console.error("Server error:", err.message);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to database:", error.message);
    process.exit(1);
  });

module.exports = app;

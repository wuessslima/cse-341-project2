try {
  console.log("Testing imports...");
  const { validateUser, validateProject } = require("./middleware/validation");
  console.log("✅ Validation imports OK");

  const userController = require("./controllers/userController");
  console.log("✅ User controller imports OK");

  const projectController = require("./controllers/projectController");
  console.log("✅ Project controller imports OK");

  const usersRouter = require("./routes/users");
  console.log("✅ Users router imports OK");

  const projectsRouter = require("./routes/projects");
  console.log("✅ Projects router imports OK");

  console.log("\n✅ All imports successful!");
} catch (error) {
  console.error("❌ Import error:", error.message);
  console.error(error.stack);
  process.exit(1);
}

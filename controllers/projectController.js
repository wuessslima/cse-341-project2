const { getDB } = require("../config/database");
const { ObjectId } = require("mongodb");
const { validateProject } = require("../middleware/validation");

// Get all projects
const getAllProjects = async (req, res, next) => {
  try {
    const db = getDB();
    const projects = await db.collection("projects").find({}).toArray();
    res.status(200).json({
      message: "Projects retrieved successfully",
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next({
      status: 500,
      message: error.message,
    });
  }
};

// Get project by ID
const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid project ID",
        status: 400,
      });
    }

    const db = getDB();
    const project = await db
      .collection("projects")
      .findOne({ _id: new ObjectId(id) });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
        status: 404,
      });
    }

    res.status(200).json({
      message: "Project retrieved successfully",
      data: project,
    });
  } catch (error) {
    next({
      status: 500,
      message: error.message,
    });
  }
};

// Create project
const createProject = async (req, res, next) => {
  try {
    const { error, value } = validateProject(req.body);

    if (error) {
      return res.status(400).json({
        message: "Validation error",
        status: 400,
        errors: error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      });
    }

    const db = getDB();
    const result = await db.collection("projects").insertOne(value);

    res.status(201).json({
      message: "Project created successfully",
      id: result.insertedId,
      data: value,
    });
  } catch (error) {
    next({
      status: 500,
      message: error.message,
    });
  }
};

// Update project
const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid project ID",
        status: 400,
      });
    }

    const { error, value } = validateProject(req.body);

    if (error) {
      return res.status(400).json({
        message: "Validation error",
        status: 400,
        errors: error.details.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      });
    }

    const db = getDB();
    const result = await db
      .collection("projects")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: value },
        { returnDocument: "after" },
      );

    if (!result.value) {
      return res.status(404).json({
        message: "Project not found",
        status: 404,
      });
    }

    res.status(200).json({
      message: "Project updated successfully",
      data: result.value,
    });
  } catch (error) {
    next({
      status: 500,
      message: error.message,
    });
  }
};

// Delete project
const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid project ID",
        status: 400,
      });
    }

    const db = getDB();
    const result = await db
      .collection("projects")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: "Project not found",
        status: 404,
      });
    }

    res.status(200).json({
      message: "Project deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    next({
      status: 500,
      message: error.message,
    });
  }
};

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};

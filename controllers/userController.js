const { getDB } = require("../config/database");
const { ObjectId } = require("mongodb");
const { validateUser } = require("../middleware/validation");

// Get all users
const getAllUsers = async (req, res, next) => {
  try {
    const db = getDB();
    const users = await db.collection("users").find({}).toArray();
    res.status(200).json({
      message: "Users retrieved successfully",
      count: users.length,
      data: users,
    });
  } catch (error) {
    next({
      status: 500,
      message: error.message,
    });
  }
};

// Get user by ID
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID",
        status: 400,
      });
    }

    const db = getDB();
    const user = await db
      .collection("users")
      .findOne({ _id: new ObjectId(id) });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        status: 404,
      });
    }

    res.status(200).json({
      message: "User retrieved successfully",
      data: user,
    });
  } catch (error) {
    next({
      status: 500,
      message: error.message,
    });
  }
};

// Create user
const createUser = async (req, res, next) => {
  try {
    const { error, value } = validateUser(req.body);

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
    const result = await db.collection("users").insertOne(value);

    res.status(201).json({
      message: "User created successfully",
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

// Update user
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID",
        status: 400,
      });
    }

    const { error, value } = validateUser(req.body);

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
      .collection("users")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: value },
        { returnDocument: "after" },
      );

    if (!result.value) {
      return res.status(404).json({
        message: "User not found",
        status: 404,
      });
    }

    res.status(200).json({
      message: "User updated successfully",
      data: result.value,
    });
  } catch (error) {
    next({
      status: 500,
      message: error.message,
    });
  }
};

// Delete user
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID",
        status: 400,
      });
    }

    const db = getDB();
    const result = await db
      .collection("users")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: "User not found",
        status: 404,
      });
    }

    res.status(200).json({
      message: "User deleted successfully",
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
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};

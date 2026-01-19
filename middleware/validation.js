const Joi = require("joi");

// User validation schema
const userSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  phone: Joi.string()
    .pattern(/^[0-9\-\(\)\s]+$/)
    .required(),
  department: Joi.string().min(3).max(50).required(),
  role: Joi.string().valid("admin", "user", "manager").required(),
  joinDate: Joi.date().required(),
  isActive: Joi.boolean().default(true),
});

// Project validation schema
const projectSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().min(10).max(500).required(),
  startDate: Joi.date().required(),
  endDate: Joi.date().min(Joi.ref("startDate")).required(),
  status: Joi.string()
    .valid("planning", "active", "on-hold", "completed")
    .required(),
  budget: Joi.number().positive().required(),
  manager: Joi.string().required(),
  team: Joi.array().items(Joi.string()).required(),
});

const validateUser = (data) => userSchema.validate(data, { abortEarly: false });
const validateProject = (data) =>
  projectSchema.validate(data, { abortEarly: false });

module.exports = { validateUser, validateProject };

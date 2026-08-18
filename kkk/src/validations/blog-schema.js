const Joi = require('joi');

const createBlogSchema = Joi.object({
  title: Joi.string().min(3).max(255).required(),
  content: Joi.string().min(10).required(),
  // userId will be taken from the authenticated user, not directly from body
});

const updateBlogSchema = Joi.object({
  title: Joi.string().min(3).max(255).optional(),
  content: Joi.string().min(10).optional(),
});

module.exports = {
  createBlogSchema,
  updateBlogSchema,
};

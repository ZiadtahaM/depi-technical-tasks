
  const joi = require('joi');
  const userschema=joi.object({
    username: joi.string().alphanum().min(3).max(30).optional(),
    email: joi.string().email().optional(),
    age: Joi.number().integer().min(18).max(100),
    password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required()
  })
  module.exports={userschema}
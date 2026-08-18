'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This file contains the definition of the User model.
     * It is responsible for defining the schema of the User table in the database.
     * The User model has the following attributes:
     * - id: Primary key, auto-incrementing integer
     * - username: String, unique, not null
     * - email: String, unique, not null
     * - password: String, not null
     * - createdAt: Date
     * - updatedAt: Date
     */
    static associate(models) {
      // define association here
      User.hasMany(models.Blog, {
        foreignKey: 'userId',
        as: 'blogs'
      });
    }
  }
  User.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'Users'
  });
  return User;
};

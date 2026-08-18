'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Blog extends Model {
    /**
     * Helper method for defining associations.
     * This file contains the definition of the Blog model.
     * It is responsible for defining the schema of the Blog table in the database.
     * The Blog model has the following attributes:
     * - id: Primary key, auto-incrementing integer
     * - title: String, not null
     * - content: Text, not null
     * - userId: Integer, foreign key to User model
     * - createdAt: Date
     * - updatedAt: Date
     */
    static associate(models) {
      // define association here
      Blog.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'author'
      });
    }
  }
  Blog.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users', // This is the table name
        key: 'id',
      }
    }
  }, {
    sequelize,
    modelName: 'Blog',
    tableName: 'Blogs'
  });
  return Blog;
};

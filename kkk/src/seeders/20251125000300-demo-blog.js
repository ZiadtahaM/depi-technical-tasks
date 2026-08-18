'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Assuming user with id 1 exists from the user seeder
    await queryInterface.bulkInsert('Blogs', [{
      title: 'My First Blog Post',
      content: 'This is the content of my first blog post. It is very interesting!',
      userId: 1, // Assuming user with ID 1 exists
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      title: 'Another Great Read',
      content: 'Here is some more amazing content for your enjoyment.',
      userId: 1, // Assuming user with ID 1 exists
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      title: 'A Post by Admin',
      content: 'This post is written by the admin user.',
      userId: 2, // Assuming user with ID 2 exists
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Blogs', null, {});
  }
};

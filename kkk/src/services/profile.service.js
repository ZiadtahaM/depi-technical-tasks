const { User } = require('../models');

class ProfileService {
  /**
   * Fetches a user by their ID.
   * @param {number} userId - The ID of the user to fetch.
   * @returns {Promise<User|null>} The user object if found, otherwise null.
   */
  static async getUserService(userId) {
    try {
      const user = await User.findByPk(userId, {
        attributes: ['id', 'username', 'email', 'createdAt', 'updatedAt'] // Exclude password
      });
      return user;
    } catch (error) {
      console.error('Error fetching user by ID:', error);
      throw new Error('Could not fetch user profile.');
    }
  }

  /**
   * Updates a user's profile information.
   * @param {number} userId - The ID of the user to update.
   * @param {object} updateData - The data to update the user profile with.
   * @returns {Promise<User|null>} The updated user object if successful, otherwise null.
   */
  static async updateProfile(userId, updateData) {
    try {
      const user = await User.findByPk(userId);
      if (!user) {
        return null;
      }

      // Update allowed fields
      if (updateData.username) user.username = updateData.username;
      if (updateData.email) user.email = updateData.email;
      // Password update should be handled separately with current password verification

      await user.save();
      return user;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw new Error('Could not update user profile.');
    }
  }
}

module.exports = ProfileService;

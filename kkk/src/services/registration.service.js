const { User } = require('../models');
const bcrypt = require('bcryptjs');

class RegistrationService {
  /**
   * Registers a new user.
   * @param {object} userDetails - The details of the user to register.
   * @param {string} userDetails.username - The username of the new user.
   * @param {string} userDetails.email - The email of the new user.
   * @param {string} userDetails.password - The plain text password of the new user.
   * @returns {Promise<User>} The newly created user object (without password).
   * @throws {Error} If user already exists or registration fails.
   */
  static async registerUser(userDetails) {
    const { username, email, password } = userDetails;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error('User with this email already exists.');
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the new user
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    // Return the created user without the password hash
    const userResponse = newUser.toJSON();
    delete userResponse.password;
    return userResponse;
  }
}

module.exports = RegistrationService;

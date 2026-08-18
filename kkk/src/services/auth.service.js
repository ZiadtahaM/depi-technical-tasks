const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In a real application, this would be an environment variable
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';

class AuthService {
  /**
   * Authenticates a user and generates a JWT token.
   * @param {string} email - The user's email.
   * @param {string} password - The user's plain text password.
   * @returns {Promise<object>} An object containing the user (without password) and a JWT token.
   * @throws {Error} If authentication fails (e.g., invalid credentials).
   */
  static async login(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new Error('Invalid credentials.');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials.');
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

    const userResponse = user.toJSON();
    delete userResponse.password;

    return { user: userResponse, token };
  }

  /**
   * Verifies a JWT token.
   * @param {string} token - The JWT token to verify.
   * @returns {object} The decoded token payload.
   * @throws {Error} If the token is invalid or expired.
   */
  static verifyToken(token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      return decoded;
    } catch (error) {
      throw new Error('Invalid or expired token.');
    }
  }
}

module.exports = AuthService;

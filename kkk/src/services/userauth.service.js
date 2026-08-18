const { User } = require('../models'); 
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken');
const JWT_SECRET_KEY = process.env.JWT_SECRET || 'secret';

class AuthService {
  // Authenticate user + generate token
  static async login(email, password) {
    // Find user
    const user = await User.findOne({ where: { email } }); 
    if (!user) {
      throw new Error('User not found'); // ← throw error
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password); 
    if (!isMatch) {
      throw new Error('Invalid credentials.');
    }

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email }, 
      JWT_SECRET_KEY, // ← consistent naming
      { expiresIn: '30m' } 
    );

    // Remove password from response
    const userResponse = user.toJSON(); // ← capital J
    delete userResponse.password; 

    return { user: userResponse, token }; 
  }

  // Verify JWT token
  static verifyToken(token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET_KEY); 
      return decoded;
    } catch (error) {
      throw new Error('Invalid or expired token'); 
    }
  }
}

module.exports = AuthService;

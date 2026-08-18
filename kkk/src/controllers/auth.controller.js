const RegistrationService = require('../services/registration.service');
const AuthService = require('../services/auth.service');
const { registerSchema, loginSchema } = require('../validations/auth-schema');

class AuthController {
  static async register(req, res) {
    try {
      const { error, value } = registerSchema.validate(req.body);
      if (error) {
        return res.status(400).send({ message: error.details[0].message });
      }

      const user = await RegistrationService.registerUser(value);
      res.status(201).send({ message: 'User registered successfully.', user });
    } catch (error) {
      res.status(400).send({ message: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { error, value } = loginSchema.validate(req.body);
      if (error) {
        return res.status(400).send({ message: error.details[0].message });
      }

      const { user, token } = await AuthService.login(value.email, value.password);
      res.status(200).send({ message: 'Logged in successfully.', user, token });
    } catch (error) {
      res.status(400).send({ message: error.message });
    }
  }
}

module.exports = AuthController;

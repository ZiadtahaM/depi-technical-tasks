const ProfileService = require('../services/profile.service');
const { profileSchema } = require('../validations/profile-schema');

class UserController {
  static async getMyProfile(req, res) {
    try {
      // req.user is set by authMiddleware
      const user = await ProfileService.getUserService(req.user.id);
      if (!user) {
        return res.status(404).send({ message: 'User not found.' });
      }
      res.status(200).send(user);
    } catch (error) {
      res.status(500).send({ message: error.message });
    }
  }

  static async updateMyProfile(req, res) {
    try {
      const { error, value } = profileSchema.validate(req.body);
      if (error) {
        return res.status(400).send({ message: error.details[0].message });
      }

      const updatedUser = await ProfileService.updateProfile(req.user.id, value);
      if (!updatedUser) {
        return res.status(404).send({ message: 'User not found.' });
      }
      res.status(200).send({ message: 'Profile updated successfully.', user: updatedUser });
    } catch (error) {
      res.status(500).send({ message: error.message });
    }
  }
}

module.exports = UserController;

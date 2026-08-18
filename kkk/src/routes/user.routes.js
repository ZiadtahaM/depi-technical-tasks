const express = require('express');
const UserController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/authMiddleware');
const loginmiddlewar= require('../middleware/loginauth')
const router = express.Router();

router.get('/me', authMiddleware, UserController.getMyProfile);
router.put('/me', authMiddleware, UserController.updateMyProfile);
router.post('/posts', loginmiddlewar, async (req, res) => {
  
    const post = await Post.create({
        title: req.body.title,
        content: req.body.content,
        userId: req.user.id  
    });
    res.json(post);
});
module.exports = router;
//انزل القران ليعمل به فاتخذوا تلاوته عملا
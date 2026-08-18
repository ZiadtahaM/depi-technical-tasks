const express = require('express');
const BlogController = require('../controllers/blog.controller');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, BlogController.createBlog);
router.get('/', BlogController.getAllBlogs);
router.get('/:id', BlogController.getBlogById);
router.put('/:id', authMiddleware, BlogController.updateBlog);
router.delete('/:id', authMiddleware, BlogController.deleteBlog);

module.exports = router;

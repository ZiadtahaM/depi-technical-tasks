const BlogService = require('../services/blog.service');
const { createBlogSchema, updateBlogSchema } = require('../validations/blog-schema');

class BlogController {
  static async createBlog(req, res) {
    try {
      const { error, value } = createBlogSchema.validate(req.body);
      if (error) {
        return res.status(400).send({ message: error.details[0].message });
      }

      const newBlog = await BlogService.createBlog({ ...value, userId: req.user.id });
      res.status(201).send({ message: 'Blog post created successfully.', blog: newBlog });
    } catch (error) {
      res.status(400).send({ message: error.message });
    }
  }

  static async getAllBlogs(req, res) {
    try {
      const blogs = await BlogService.getAllBlogs();
      res.status(200).send(blogs);
    } catch (error) {
      res.status(500).send({ message: error.message });
    }
  }

  static async getBlogById(req, res) {
    try {
      const blog = await BlogService.getBlogById(req.params.id);
      if (!blog) {
        return res.status(404).send({ message: 'Blog post not found.' });
      }
      res.status(200).send(blog);
    } catch (error) {
      res.status(500).send({ message: error.message });
    }
  }

  static async updateBlog(req, res) {
    try {
      const { error, value } = updateBlogSchema.validate(req.body);
      if (error) {
        return res.status(400).send({ message: error.details[0].message });
      }

      const updatedBlog = await BlogService.updateBlog(req.params.id, value, req.user.id);
      res.status(200).send({ message: 'Blog post updated successfully.', blog: updatedBlog });
    } catch (error) {
      if (error.message === 'Unauthorized to update this blog post.') {
        return res.status(403).send({ message: error.message });
      }
      res.status(500).send({ message: error.message });
    }
  }

  static async deleteBlog(req, res) {
    try {
      const success = await BlogService.deleteBlog(req.params.id, req.user.id);
      if (!success) {
        return res.status(404).send({ message: 'Blog post not found.' });
      }
      res.status(200).send({ message: 'Blog post deleted successfully.' });
    } catch (error) {
      if (error.message === 'Unauthorized to delete this blog post.') {
        return res.status(403).send({ message: error.message });
      }
      res.status(500).send({ message: error.message });
    }
  }
}

module.exports = BlogController;

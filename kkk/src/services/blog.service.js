const { Blog, User } = require('../models');

class BlogService {
  /**
   * Creates a new blog post.
   * @param {object} blogData - The data for the new blog post.
   * @param {string} blogData.title - The title of the blog post.
   * @param {string} blogData.content - The content of the blog post.
   * @param {number} blogData.userId - The ID of the user creating the post.
   * @returns {Promise<Blog>} The newly created blog post.
   * @throws {Error} If creation fails.
   */
  static async createBlog(blogData) {
    try {
      const newBlog = await Blog.create(blogData);
      return newBlog;
    } catch (error) {
      console.error('Error creating blog post:', error);
      throw new Error('Could not create blog post.');
    }
  }

  /**
   * Retrieves all blog posts, optionally filtered by user ID.
   * @param {number} [userId] - Optional user ID to filter posts.
   * @returns {Promise<Blog[]>} An array of blog posts.
   * @throws {Error} If retrieval fails.
   */
  static async getAllBlogs(userId = null) {
    try {
      const whereClause = userId ? { userId } : {};
      const blogs = await Blog.findAll({
        where: whereClause,
        include: [{
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        }],
        order: [['createdAt', 'DESC']]
      });
      return blogs;
    } catch (error) {
      console.error('Error fetching all blog posts:', error);
      throw new Error('Could not retrieve blog posts.');
    }
  }

  /**
   * Retrieves a single blog post by its ID.
   * @param {number} blogId - The ID of the blog post to retrieve.
   * @returns {Promise<Blog|null>} The blog post object if found, otherwise null.
   * @throws {Error} If retrieval fails.
   */
  static async getBlogById(blogId) {
    try {
      const blog = await Blog.findByPk(blogId, {
        include: [{
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        }]
      });
      return blog;
    } catch (error) {
      console.error('Error fetching blog post by ID:', error);
      throw new Error('Could not retrieve blog post.');
    }
  }

  /**
   * Updates an existing blog post.
   * @param {number} blogId - The ID of the blog post to update.
   * @param {object} updateData - The data to update the blog post with.
   * @param {number} userId - The ID of the user attempting to update (for authorization).
   * @returns {Promise<Blog|null>} The updated blog post object if successful, otherwise null.
   * @throws {Error} If update fails or user is not authorized.
   */
  static async updateBlog(blogId, updateData, userId) {
    try {
      const blog = await Blog.findByPk(blogId);
      if (!blog) {
        return null;
      }
      if (blog.userId !== userId) {
        throw new Error('Unauthorized to update this blog post.');
      }

      await blog.update(updateData);
      return blog;
    } catch (error) {
      console.error('Error updating blog post:', error);
      throw error; // Re-throw specific error for unauthorized
    }
  }

  /**
   * Deletes a blog post.
   * @param {number} blogId - The ID of the blog post to delete.
   * @param {number} userId - The ID of the user attempting to delete (for authorization).
   * @returns {Promise<boolean>} True if deletion was successful, false otherwise.
   * @throws {Error} If deletion fails or user is not authorized.
   */
  static async deleteBlog(blogId, userId) {
    try {
      const blog = await Blog.findByPk(blogId);
      if (!blog) {
        return false;
      }
      if (blog.userId !== userId) {
        throw new Error('Unauthorized to delete this blog post.');
      }

      await blog.destroy();
      return true;
    } catch (error) {
      console.error('Error deleting blog post:', error);
      throw error; // Re-throw specific error for unauthorized
    }
  }
}

module.exports = BlogService;

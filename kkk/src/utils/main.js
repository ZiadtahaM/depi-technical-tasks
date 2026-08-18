/**
 * main.js
 * Main utility functions.
 */

class MainUtils {
  /**
   * A simple utility function to format a message.
   * @param {string} message - The message to format.
   * @returns {string} The formatted message.
   */
  static formatMessage(message) {
    return `[UTIL] ${message}`;
  }
}

module.exports = MainUtils;

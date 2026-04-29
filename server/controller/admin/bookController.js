const db = require("../../models");
const helper = require("../../utils/helper");

const Book = db.Book;

module.exports = {
  // Create a new book
  createBook: async (req, res) => {
    try {
      const { title, author, publishedYear, availableCopies } = req.body;

      if (!title || !author) {
        return helper.failure(res, "Title and Author are required");
      }

      const book = await Book.create({
        title,
        author,
        publishedYear,
        availableCopies,
      });

      return helper.success(res, "Book created successfully", book);
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  // Get all books
getAllBooks: async (req, res) => {
  try {
    console.log("API HIT ✅");   

    const books = await Book.findAll();

    return helper.success(res, "Books fetched successfully", books);
  } catch (error) {
    return helper.error(res, error.message);
  }
},

  // Get single book by id
  getBookById: async (req, res) => {
    try {
      const { id } = req.params;

      const book = await Book.findByPk(id);

      if (!book) {
        return helper.failed(res, "Book not found");
      }

      return helper.success(res, "Book fetched successfully", book);
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  // Update book
  updateBook: async (req, res) => {
    try {
      const { id } = req.params;
      const { title, author, publishedYear, availableCopies } = req.body;

      const book = await Book.findByPk(id);

      if (!book) {
        return helper.failed(res, "Book not found");
      }

      await book.update({
        title: title || book.title,
        author: author || book.author,
        publishedYear: publishedYear || book.publishedYear,
        availableCopies:
          availableCopies !== undefined
            ? availableCopies
            : book.availableCopies,
      });

      return helper.success(res, "Book updated successfully", book);
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  // Delete book
  deleteBook: async (req, res) => {
    try {
      const { id } = req.params;

      const book = await Book.findByPk(id);

      if (!book) {
        return helper.failed(res, "Book not found");
      }

      await book.destroy();

      return helper.success(res, "Book deleted successfully");
    } catch (error) {
      return helper.error(res, error.message);
    }
  },
};

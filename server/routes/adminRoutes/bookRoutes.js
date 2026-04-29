const express = require("express");
const router = express.Router();

const auth = require("../../middleware/authMiddleware");
const bookController = require("../../controller/admin/bookController");

router.post("/books", auth.verifyToken, bookController.createBook);
router.put("/books/:id", auth.verifyToken, bookController.updateBook);
router.delete("/books/:id", auth.verifyToken, bookController.deleteBook);

router.get("/books",  bookController.getAllBooks);
router.get("/books/:id",  bookController.getBookById);

module.exports = router;

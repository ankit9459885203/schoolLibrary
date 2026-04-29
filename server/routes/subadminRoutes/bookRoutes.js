const express = require("express");
const router = express.Router();

const auth = require("../../middleware/authMiddleware");
const bookController = require("../../controller/subadmin/bookController");
const checkPermission = require("../../middleware/permissionMiddleware");


router.post("/create", auth.verifyToken,checkPermission("books", "canCreate"), bookController.createBook);
router.put("/books/:id", auth.verifyToken, checkPermission("books", "canUpdate"), bookController.updateBook);
router.delete("/books/:id", auth.verifyToken, checkPermission("books", "canDelete"), bookController.deleteBook);

router.get("/all", auth.verifyToken, checkPermission("books", "canReadAll"), bookController.getAllBooks);
router.get("/books/:id", auth.verifyToken, checkPermission("books", "canReadById"), bookController.getBookById);

module.exports = router;

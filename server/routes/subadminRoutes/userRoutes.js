const express = require("express");
const router = express.Router();

const userController = require("../../controller/subadmin/userController");
const auth = require("../../middleware/authMiddleware");
const checkPermission = require("../../middleware/permissionMiddleware");

router.post("/create", auth.verifyToken, checkPermission("users", "canCreate"), userController.createUser);
router.get("/all", auth.verifyToken, checkPermission("users", "canReadAll"), userController.getAllUsers);
router.get("/user/:id", auth.verifyToken, checkPermission("users", "canReadById"), userController.getUserById);
router.put("/update/:id", auth.verifyToken, checkPermission("users", "canUpdate"), userController.updateUser);
router.delete("/delete/:id", auth.verifyToken, checkPermission("users", "canDelete"), userController.deleteUser);
router.put("/block/:id", auth.verifyToken, checkPermission("users", "canBlock"), userController.blockUser);
router.put("/unblock/:id", auth.verifyToken, checkPermission("users", "canUnblock"), userController.unblockUser);

module.exports = router;

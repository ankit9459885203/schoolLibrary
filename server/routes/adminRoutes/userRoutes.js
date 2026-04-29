const express = require("express");
const router = express.Router();

const userController = require("../../controller/admin/userController");
const auth = require("../../middleware/authMiddleware");
const role = require("../../middleware/roleMiddleware");


router.post("/create", auth.verifyToken, userController.createUser);

router.get("/all", auth.verifyToken, userController.getAllUsers);

router.get("/subadmins", auth.verifyToken, userController.getAllSubadmins);

router.get("/users/:id", auth.verifyToken, userController.getUserById);

router.put("/update/:id", auth.verifyToken, userController.updateUser);

router.delete("/delete/:id", auth.verifyToken, userController.deleteUser);

router.put("/block/:id", auth.verifyToken, userController.blockUser);

router.put("/unblock/:id", auth.verifyToken, userController.unblockUser);


module.exports = router;

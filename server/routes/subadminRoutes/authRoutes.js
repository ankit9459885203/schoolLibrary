const express = require("express");
const router = express.Router();

const auth = require("../../middleware/authMiddleware");
// const checkPermission = require("../../middleware/checkPermission");
const authController = require("../../controller/subadmin/authController");


router.post("/login", authController.login);
router.get("/profile", auth.verifyToken, authController.getProfile);
router.post("/logout", auth.verifyToken, authController.logout);
router.post("/changePassword",auth.verifyToken , authController.changePassword);
router.get("/chart", auth.verifyToken, authController.chartData);
router.get("/dashboard",auth.verifyToken,authController.dashboard);

module.exports = router;

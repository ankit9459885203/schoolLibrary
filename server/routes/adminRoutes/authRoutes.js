const express = require("express");
const router = express.Router();

const auth = require("../../middleware/authMiddleware");
const authController = require("../../controller/admin/authController");
const adminrole = require("../../middleware/roleMiddleware");

router.put("/subadmin/:id/permissions",auth.verifyToken, adminrole.isLibrarian(),authController.updatePermissions);
router.get("/permissions/:id" , auth.verifyToken,authController.getPermissions)

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/changePassword",auth.verifyToken , authController.changePassword);


router.get("/profile", auth.verifyToken, authController.getProfile);
router.post("/logout", auth.verifyToken, authController.logout);

router.get("/dashboard", auth.verifyToken, authController.dashboard);
router.get("/chart", auth.verifyToken, authController.chartData);

module.exports = router;

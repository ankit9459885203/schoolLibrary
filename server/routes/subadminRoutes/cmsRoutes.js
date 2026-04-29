const express = require("express");
const router = express.Router();

const auth = require("../../middleware/authMiddleware");
const cmsController = require("../../controller/subadmin/cmsController");
const checkPermission = require("../../middleware/permissionMiddleware");

router.get("/privacyPolicy" ,cmsController.privacy_policy);
router.put("/privacyPolicy", auth.verifyToken ,checkPermission("cms", "canUpdate"), cmsController.privacypolicy);

router.get("/aboutUs" , cmsController.aboutus);
router.put("/aboutUs", auth.verifyToken ,checkPermission("cms", "canUpdate"), cmsController.updateabout);

router.get("/terms",   cmsController.term);
router.put("/terms", auth.verifyToken  , checkPermission("cms", "canUpdate"), cmsController.updateterm);




module.exports = router;
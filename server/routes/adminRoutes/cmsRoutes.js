const express = require("express");
const router = express.Router();

const auth = require("../../middleware/authMiddleware");
const role = require("../../middleware/roleMiddleware");
const cmsController = require("../../controller/admin/cmsController");

router.get("/privacyPolicy" ,cmsController.privacy_policy);
router.put("/privacyPolicy", auth.verifyToken , cmsController.privacypolicy);

router.get("/aboutUs" , cmsController.aboutus);
router.put("/aboutUs", auth.verifyToken , cmsController.updateabout);

router.get("/terms",   cmsController.term);
router.put("/terms", auth.verifyToken  , cmsController.updateterm);




module.exports = router;
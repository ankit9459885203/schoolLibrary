const jwt = require("jsonwebtoken");
const db = require('../models');
const secret = process.env.JWT_SECRET;
const helper = require("../utils/helper"); 

module.exports = {
 verifyToken: async (req, res, next) => {
    try {

          // ========== STEP 1: CHECK IF AUTHORIZATION HEADER EXISTS ==========
      if (!req.headers.authorization) {
        return helper.failed(res, "Token missing.",);
      }


      // ========== STEP 2: EXTRACT TOKEN FROM HEADER ==========
      const authHeader = req.headers["authorization"];
      const token = authHeader.split(" ")[1];

      //  ========== STEP 3: VERIFY TOKEN SIGNATURE ==========
      const decoded = jwt.verify(token, secret);



         // ========== STEP 4: VERIFY USER EXISTS IN DATABASE ==========
      const userData = await db.User.findByPk(decoded.id, {
        attributes: { exclude: ["password"] },
      });
      if (!userData || userData.isBlocked) {
        return helper.error(res, "Session expired. Please login again.", 401);
      }
    

       // ========== STEP 5: ATTACH USER DATA TO REQUEST OBJECT, as password is already excluded ==========
      req.user = userData;
      // console.log("USER FROM DB:", userData);


        // ========== STEP 6: PROCEED TO NEXT MIDDLEWARE/ROUTE ==========
      next();

    } catch (error) {
      return helper.failed(res, "invalid token", 403);
    }
  },
 
};

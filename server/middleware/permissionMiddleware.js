
const db = require("../models");
const helper = require("../utils/helper");

module.exports = (moduleName, action) => {
  return async (req, res, next) => {
    try {
      const permission = await db.UserPermission.findOne({
        where: {
          userId: req.user.id,
          module: moduleName,
        },
      });

      if (!permission || !permission[action]) {
        return helper.forbidden(res, "Permission denied");
      }

      next();
    } catch (error) {
      return helper.error(res, error.message);
    }
  };
};
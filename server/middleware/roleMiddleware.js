const helper = require("../utils/helper");

module.exports.isLibrarian = () => {
  return (req, res, next) => {
    if (req.user.role !== "librarian") {
      return helper.forbidden(res, "Only librarian can access this");
    }
    next();
  };
};
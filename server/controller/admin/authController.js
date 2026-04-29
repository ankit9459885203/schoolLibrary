const db = require("../../models");
const helper = require("../../utils/helper");
const imageHelper = require("../../utils/imageHelper");
const UserPermission = db.UserPermission;
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");

const User = db.User;
const SECRET = process.env.JWT_SECRET;


module.exports = {
  register: async (req, res) => {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password || !role) {
        return helper.failed(res, "All fields are required");
      }

      // check existing user
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return helper.failed(res, "Email already exists");
      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // upload image
      let imagePath = null;
      if (req.files && req.files.image) {
        imagePath = await imageHelper.fileUpload(req.files.image);
      }

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role,
        image: imagePath,
      });

      return helper.success(res, "User registered successfully", user);
    } catch (error) {
      return helper.error(res, error.message);
    }
  },



  

  // Login user
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return helper.failed(res, "Email and password are required");
      }

      const user = await User.findOne({ where: { email } });

      if (!user) {
        return helper.failed(res, "Invalid email or password");
      }

        if (user.role !== "librarian") {
      return helper.forbidden(res, "Only librarian can login");
    }

      // compare password
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return helper.failed(res, "Invalid email or password");
      }

      // check if blocked
      if (user.isBlocked) {
        return helper.failed(res, "User is blocked");
      }

      // generate token
      const token = jwt.sign({ id: user.id, role: user.role }, SECRET, {
        expiresIn: "3d",
      });

      return helper.success(res, "Login successful", {
        token,
        user,
      });
    } catch (error) {
      return helper.error(res, error.message);
    }
  },
getProfile: async (req, res) => {
  try {
    return helper.success(res, "User profile fetched successfully", req.user);
  } catch (error) {
    return helper.error(res, "Internal Server Error: " + error.message);
  }
},
  // Logout (handled on frontend)
  logout: async (req, res) => {
    try {
      return helper.success(res, "Logout successful");
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  // Change Password
changePassword: async (req, res) => {
  try {
    const userId = req.user.id; // from token middleware
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return helper.failed(res, "Old password and new password are required");
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return helper.failed(res, "User not found");
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return helper.failed(res, "Old password is incorrect");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await user.update({ password: hashedPassword });
    return helper.success(res, "Password changed successfully");
  } catch (error) {
    return helper.error(res, error.message);
  }
},

  dashboard: async (req, res) => {
    try {
      const students = await db.User.count({ where: { role: "student" } });
      const librarians = await db.User.count({ where: { role: "librarian" } });

      const books = await db.Book.count();
      const borrowings = await db.Borrowing.count();

      return helper.success(res, "Dashboard data fetched successfully", {
        students,
        librarians,
        books,
        borrowings,
      });
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  chartData: async (req, res) => {
    try {
      const currentYear = new Date().getFullYear();

      const categories = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      const data = await Promise.all(
        categories.map(async (_, index) => {
          const start = new Date(currentYear, index, 1);
          const end = new Date(currentYear, index + 1, 0, 23, 59, 59);

          const studentCount = await db.User.count({
            where: {
              role: "student",
              createdAt: { [Op.between]: [start, end] },
            },
          });

          const bookCount = await db.Book.count({
            where: {
              createdAt: { [Op.between]: [start, end] },
            },
          });

          return { studentCount, bookCount };
        }),
      );

      return res.json({
        categories,
        data: {
          students: data.map((d) => d.studentCount),
          books: data.map((d) => d.bookCount),
        },
      });
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  updatePermissions: async (req, res) => {
    try {
      const { id } = req.params; // user id
      const permissions = req.body; // array format

      // Check user exists
      const user = await User.findByPk(id);
      if (!user) {
        return helper.failed(res, "User not found");
      }

      if (!Array.isArray(permissions)) {
        return helper.failed(res, "Permissions must be an array");
      }

      // Prepare data
    const data = permissions.map((p) => ({
      userId: id,
      module: p.module,

      canCreate: p.canCreate || false,
      canReadAll: p.canReadAll || false,
      canReadById: p.canReadById || false,
      canUpdate: p.canUpdate || false,
      canDelete: p.canDelete || false,

      dashboard: p.dashboard || false,
      cms: p.cms || false,

      canBlock: p.canBlock || false,
      canUnblock: p.canUnblock || false,
    }));

    await UserPermission.bulkCreate(data, {
      updateOnDuplicate: [
        "canCreate",
        "canReadAll",
        "canReadById",
        "canUpdate",
        "canDelete",
        "dashboard",
        "cms",
        "canBlock",
        "canUnblock",
      ],
    });

    const updatedPermissions = await UserPermission.findAll({
      where: { userId: id },
    });

    return helper.success(res, "Permissions updated successfully", {
      userId: id,
      permissions: updatedPermissions,
    });

  } catch (error) {
    console.error(error);
    return helper.error(res, error.message);
  }
},


getPermissions: async (req, res) => {
  try {
    const { id } = req.params; // user id

    const user = await User.findByPk(id);
    if (!user) {
      return helper.failed(res, "User not found");
    }

    const permissions = await UserPermission.findAll({
      where: { userId: id },
    });

    return helper.success(res, "Permissions fetched successfully", {
      userId: id,
      permissions,
    });

  } catch (error) {
    console.error(error);
    return helper.error(res, error.message);
  }
}

};

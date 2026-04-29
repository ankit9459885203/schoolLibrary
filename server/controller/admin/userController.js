const db = require("../../models");
const helper = require("../../utils/helper");
const imageHelper = require("../../utils/imageHelper");
const bcrypt = require("bcrypt");

const User = db.User;

module.exports = {
  // Get all users
  getAllUsers: async (req, res) => {
    try {
      const users = await User.findAll({
        attributes: { exclude: [] },
      });

      return helper.success(res, "Users fetched successfully", users);
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  // Get user by id
  getUserById: async (req, res) => {
    try {
      const { id } = req.params;

      const user = await User.findByPk(id);

      if (!user) {
        return helper.failed(res, "User not found");
      }

      return helper.success(res, "User fetched successfully", user);
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

// ================== GET ALL SUBADMINS ==================
getAllSubadmins: async (req, res) => {
  try {
    const subadmins = await User.findAll({
      where: { role: "subadmin" },
      attributes: { exclude: ["password"] }
    });

    return res.status(200).json({
      success: true,
      message: "Subadmins fetched successfully",
      body: subadmins   // ✅ explicitly returning body
    });

  } catch (error) {
    return helper.error(res, error.message);
  }
},
  // ================== CREATE USER ==================
createUser: async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    //  Validation
    if (!name || !email || !password || !role) {
      return helper.failed(res, "All fields are required");
    }

    const allowedRoles = ["subadmin", "student"];
    if (!allowedRoles.includes(role)) {
      return helper.failed(res, "Invalid role. Only subadmin or student allowed");
    }

    // Only librarian can create subadmin
    if (role === "subadmin" && req.user.role !== "librarian") {
      return helper.forbidden(res, "Only admin can create subadmin");
    }

    // Check duplicate
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return helper.failed(res, "User already exists with this email");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let imagePath = null;
    if (req.files && req.files.image) {
      imagePath = await imageHelper.fileUpload(req.files.image);
    }

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      image: imagePath,   // 👈 added
    });

    const userData = newUser.toJSON();
    delete userData.password;

    return res.status(201).json({
      message: `${role} created successfully`,
      data: userData
    });

  } catch (error) {
    return helper.error(res, error.message);
  }
},

updateUser: async (req, res) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const user = await User.findByPk(id);
    if (!user) {
      return helper.failed(res, "User not found");
    }

    // Handle image upload (optional)
    let imagePath = user.image;
    if (req.files && req.files.image) {
      imagePath = await imageHelper.fileUpload(req.files.image);
    }

    // If password is being updated → hash it
    let updatedData = {
      name: req.body.name || user.name,
      email: req.body.email || user.email,
      role: req.body.role || user.role,
      image: imagePath,
    };

    if (req.body.password) {
      updatedData.password = await bcrypt.hash(req.body.password, 10);
    }

    // Update user
    await user.update(updatedData);

    return helper.success(res, "User updated successfully", user);
  } catch (error) {
    console.error(error);
    return helper.error(res, error.message);
  }
},

 

  // Delete user
  deleteUser: async (req, res) => {
    try {
      const { id } = req.params;

      const user = await User.findByPk(id);

      if (!user) {
        return helper.failed(res, "User not found");
      }

      await user.destroy();

      return helper.success(res, "User deleted successfully");
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  // Block user (librarian only)
  blockUser: async (req, res) => {
    try {
      const { id } = req.params;
      const adminId = req.user.id; // Get the ID of the person performing the action

      // ========== STEP 1: SELF-BLOCK VALIDATION ==========
      if (parseInt(id) === parseInt(adminId)) {
        return helper.failed(res, "You cannot block your own account.");
      }

      const user = await User.findByPk(id);

      if (!user) {
        return helper.failed(res, "User not found");
      }

      await user.update({ isBlocked: true });

      return helper.success(res, "User blocked successfully");
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

  // Unblock user
  unblockUser: async (req, res) => {
    try {
      const { id } = req.params;

      const user = await User.findByPk(id);

      if (!user) {
        return helper.failed(res, "User not found");
      }

      await user.update({ isBlocked: false });

      return helper.success(res, "User unblocked successfully");
    } catch (error) {
      return helper.error(res, error.message);
    }
  },

 
};


import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

const generateToken = (admin) => {
  return jwt.sign(
    { id: admin._id, tokenVersion: admin.tokenVersion ?? 0 },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// @desc Admin login
// @route POST /api/auth/login
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successful.",
      token: generateToken(admin),
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Admin login failed.",
    });
  }
};

// @desc Change admin email and/or password after verifying current credentials
// @route POST /api/auth/change-credentials
export const changeAdminCredentials = async (req, res) => {
  try {
    const {
      currentEmail,
      currentPassword,
      newEmail,
      newPassword,
    } = req.body || {};

    if (
      typeof currentEmail !== "string" ||
      !currentEmail.trim() ||
      typeof currentPassword !== "string" ||
      !currentPassword
    ) {
      return res.status(400).json({
        success: false,
        message: "Current email and password are required.",
      });
    }

    if (
      (newEmail !== undefined && typeof newEmail !== "string") ||
      (newPassword !== undefined && typeof newPassword !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "New email and password must be valid text values.",
      });
    }

    const normalizedNewEmail = newEmail?.trim().toLowerCase() || "";
    const hasNewPassword = Boolean(newPassword);

    if (!normalizedNewEmail && !hasNewPassword) {
      return res.status(400).json({
        success: false,
        message: "Enter a new email address or a new password.",
      });
    }

    if (
      normalizedNewEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedNewEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid new email address.",
      });
    }

    if (hasNewPassword && newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must contain at least 8 characters.",
      });
    }

    const admin = await Admin.findOne({
      email: currentEmail.trim().toLowerCase(),
    }).select("+password");

    if (!admin || !(await admin.comparePassword(currentPassword))) {
      return res.status(401).json({
        success: false,
        message: "Current email or password is incorrect.",
      });
    }

    let credentialsChanged = false;

    if (normalizedNewEmail && normalizedNewEmail !== admin.email) {
      const emailInUse = await Admin.findOne({ email: normalizedNewEmail });

      if (emailInUse && !emailInUse._id.equals(admin._id)) {
        return res.status(409).json({
          success: false,
          message: "That email address is already in use.",
        });
      }

      admin.email = normalizedNewEmail;
      credentialsChanged = true;
    }

    if (hasNewPassword) {
      admin.password = newPassword;
      credentialsChanged = true;
    }

    if (!credentialsChanged) {
      return res.status(400).json({
        success: false,
        message: "The new credentials must differ from the current ones.",
      });
    }

    admin.tokenVersion = (admin.tokenVersion ?? 0) + 1;
    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Credentials updated. Please sign in again.",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "That email address is already in use.",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Admin credential update failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Could not update admin credentials.",
    });
  }
};

// @desc Get logged-in admin
// @route GET /api/auth/me
export const getAdminProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
};

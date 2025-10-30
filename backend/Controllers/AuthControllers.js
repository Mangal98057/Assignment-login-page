import User from "../Models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/**
 * @desc   Register a new user (Auto ID, Role, Date)
 * @route  POST /api/auth/register
 * @access Public
 */
export const registerUser = async (req, res) => {
  try {
    const { name, dob, email, password, role } = req.body;

    //Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    //Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //Create user
    const user = await User.create({
      name,
      dob,
      email,
      password: hashedPassword,
      role: role || "User",
      userId: `USR-${Date.now()}`,
    });

    //Generate JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    //Response
    res.status(201).json({
      user: {
        _id: user._id,
        userId: user.userId,
        name: user.name,
        dob: user.dob,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
      token,
    });
  } catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * @desc   Login user
 * @route  POST /api/auth/login
 * @access Public
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    //Find user
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    //Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    //Generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    //Response
    res.json({
      user: {
        _id: user._id,
        userId: user.userId,
        name: user.name,
        dob: user.dob,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
      token,
    });
  } catch (error) {
    console.error("Error in loginUser:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * @desc   Get all users (Protected)
 * @route  GET /api/auth/users
 * @access Private
 */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, "-password");

    // Add temporary Active/Inactive for UI
    const usersWithStatus = users.map((u) => ({
      ...u._doc,
      status: Math.random() > 0.5 ? "Active" : "Inactive",
    }));

    res.status(200).json(usersWithStatus);
  } catch (error) {
    console.error("Error in getAllUsers:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * @desc   Update user (Partial, Safe)
 * @route  PUT /api/auth/users/:id
 * @access Private/Admin
 */
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Build update object dynamically (partial update)
    const { name, dob, email, role, status } = req.body;
    const updateFields = {};
    if (name) updateFields.name = name;
    if (dob) updateFields.dob = dob;
    if (email) updateFields.email = email;
    if (role) updateFields.role = role;
    if (status) updateFields.status = status;

    // Update without triggering full validation
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true, runValidators: false }
    );

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error in updateUser:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * @desc   Delete user
 * @route  DELETE /api/auth/users/:id
 * @access Private/Admin
 */
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);
    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error in deleteUser:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

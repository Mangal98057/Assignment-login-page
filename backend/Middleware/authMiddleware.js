import jwt from "jsonwebtoken";
import User from "../Models/User.js";

/**
 * @desc   Middleware to protect routes
 * @access Private
 */
export const protect = async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extract token
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user from token payload
      req.user = await User.findById(decoded.id).select("-password");

      // Continue to next middleware or route
      next();
    } catch (error) {
      console.error("Token verification failed:", error.message);
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  // If no token was found
  if (!token) {
    return res.status(401).json({ message: "No token, not authorized" });
  }
};

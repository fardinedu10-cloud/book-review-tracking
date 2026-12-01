const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Checks that the request has a valid token and attaches the user to req.user
const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Token must come as: Authorization: Bearer <token>
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }

    try {
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find the user but leave out the password
        const user = await User.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ message: "User no longer exists" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Not authorized, invalid token" });
    }
};

module.exports = authMiddleware;
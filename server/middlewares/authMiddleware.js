import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  let token;

  // Check Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    console.log("Auth Error: Not authorized, no token");
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Provide both forms for compatibility with different controllers
    // - `req.userId` (direct) and `req.user.userId` (object)
    req.userId = decoded.userId;
    req.user = { userId: decoded.userId };

    next();
  } catch (error) {
    console.log("Auth Error: Token failed -", error.message);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

export default protect;

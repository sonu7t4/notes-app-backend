import jwt from 'jsonwebtoken'

const authMiddleware = (req, res, next) => {
  // Get token from request header
  const token = req.headers.authorization?.split(' ')[1]

  // If no token found
  if (!token) {
    return res.status(401).json({ message: 'No token, access denied' })
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Attach user id to request
    req.user = decoded

    next()

  } catch (err) {
    res.status(401).json({ message: 'Invalid token' })
  }
}

export default authMiddleware
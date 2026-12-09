
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // Check if user is logged in
    if (!req.user) {
      return res.status(401).json({
        message: 'Please log in first',
      })
    }

    // Check whether user's role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'You do not have permission to access this resource',
      })
    }

    next()
  }
}

module.exports = { authorizeRoles }

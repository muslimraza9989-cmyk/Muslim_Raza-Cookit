const { authRequired } = require('./auth');

function adminRequired(req, res, next) {
  // authRequired should be used before this middleware to populate req.user
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  if (!req.user.isAdmin) {
    return res.status(403).json({ message: 'Admin privileges required' });
  }
  return next();
}

module.exports = { adminRequired };

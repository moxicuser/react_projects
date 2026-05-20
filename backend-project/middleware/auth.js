const authMiddleware = (req, res, next) => {
  if (!req.session?.user) {
    return res.status(401).json({ message: 'Please login to continue' });
  }

  req.user = req.session.user;
  next();
};

module.exports = authMiddleware;

function roleAuth(roles = []) {
  return (req, res, next) => {
    const user = req.user; 
    if (!roles.includes(user.roleType)) {
      return res.status(403).json({ message: "Access Denied" });
    }

    next(); 
  };
}

module.exports = roleAuth;

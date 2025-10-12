const restricTO = (...roles) => {
  return (req, res, next) => {
    const userRole = req.userr.role;
    if (!roles.includes(userRole)) {
      return res.status(403).json({
        message: "You dont have permission.",
      });
    }
    next();
  };
};
module.exports = restricTO;

const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    console.log("Role Middleware");

    // Later you'll check the user's role here
    next();
  };
};

module.exports = roleMiddleware;
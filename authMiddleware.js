module.exports = (req, res, next) => {
  console.log("Auth Middleware");

  // Later you'll verify JWT here
  next();
};
exports.adminDashboard = async (req, res) => {
  res.json({
    message: "Welcome to Admin Dashboard",
    user: req.user // Attached by the auth middleware
  });
};
const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboardController");

router.get("/admin/dashboard", dashboardController.adminDashboard);

router.get("/student/dashboard", dashboardController.studentDashboard);

module.exports = router;
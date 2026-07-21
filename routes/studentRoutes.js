const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");

// Dashboard
router.get("/student/dashboard", (req, res) => {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    res.render("studentDashboard", {
        user: req.session.user
    });

});

// Quiz List
router.get("/student/quizzes", studentController.quizList);

// Start Quiz
router.get("/student/start/:id", studentController.startQuiz);

module.exports = router;
const express = require("express");
const router = express.Router();

const quizController = require("../controllers/quizController");

// Add Quiz Page
router.get("/quizzes/add", quizController.addQuizPage);

// Save Quiz
router.post("/quizzes/add", quizController.addQuiz);

// View Quizzes
router.get("/quizzes", quizController.viewQuizzes);

// Delete Quiz
router.get("/quizzes/delete/:id", quizController.deleteQuiz);

module.exports = router;
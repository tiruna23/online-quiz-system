const express = require("express");
const router = express.Router();

const questionController = require("../controllers/questionController");

// ===============================
// Add Question
// ===============================
router.get("/add-question", questionController.addQuestionPage);
router.post("/add-question", questionController.addQuestion);

// ===============================
// View Questions
// ===============================
router.get("/questions", questionController.viewQuestions);

// ===============================
// Delete Question
// ===============================
router.get("/delete-question/:id", questionController.deleteQuestion);

module.exports = router;
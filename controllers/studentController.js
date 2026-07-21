const Result = require("../models/resultModel");

// ===============================
// Show Quiz List
// ===============================
exports.quizList = (req, res) => {

    Result.getAllQuizzes((err, quizzes) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.render("studentQuizList", {
            quizzes: quizzes
        });

    });

};

// ===============================
// Start Quiz
// ===============================
exports.startQuiz = (req, res) => {

    const quiz_id = req.params.id;

    console.log("==================================");
    console.log("Quiz ID:", quiz_id);

    Result.getQuestionsByQuiz(quiz_id, (err, questions) => {

        if (err) {
            console.log("Database Error:", err);
            return res.send("Database Error");
        }

        console.log("Total Questions:", questions.length);
        console.log(questions);

        if (questions.length === 0) {
            return res.send("No Questions Found For This Quiz");
        }

        res.render("startQuiz", {
            quiz_id: quiz_id,
            questions: questions
        });

    });

};
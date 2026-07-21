const Result = require("../models/resultModel");
const Question = require("../models/questionModel");

// ===============================
// Submit Quiz
// ===============================
const submitQuiz = (req, res) => {

    const quiz_id = req.body.quiz_id;
    const user_id = req.session.user.id;

    Question.getQuestionsByQuiz(quiz_id, (err, questions) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        let score = 0;
        let total_marks = 0;

        questions.forEach((question) => {

            total_marks += question.marks;

            const userAnswer = req.body["answer_" + question.id];

            if (userAnswer === question.correct_option) {
                score += question.marks;
            }

        });

        Result.saveResult(
            user_id,
            quiz_id,
            score,
            total_marks,
            (err) => {

                if (err) {
                    console.log(err);
                    return res.send("Result Save Failed");
                }

                res.render("result", {
                    score: score,
                    total_marks: total_marks
                });

            }
        );

    });

};

module.exports = {
    submitQuiz
};
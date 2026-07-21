const Question = require("../models/questionModel");

// ===============================
// Add Question Page
// ===============================
exports.addQuestionPage = (req, res) => {

    Question.getAllQuizzes((err, quizzes) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.render("addQuestion", {
            quizzes: quizzes
        });

    });

};

// ===============================
// Save Question
// ===============================
exports.addQuestion = (req, res) => {

    const {
        quiz_id,
        question,
        option1,
        option2,
        option3,
        option4,
        correct_option,
        marks
    } = req.body;

    if (
        !quiz_id ||
        !question ||
        !option1 ||
        !option2 ||
        !option3 ||
        !option4 ||
        !correct_option ||
        !marks
    ) {
        return res.send("All fields are required");
    }

    Question.addQuestion(
        quiz_id,
        question,
        option1,
        option2,
        option3,
        option4,
        correct_option,
        marks,
        (err) => {

            if (err) {
                console.log(err);
                return res.send("Database Error");
            }

            res.redirect("/questions");

        }
    );

};

// ===============================
// View Questions
// ===============================
exports.viewQuestions = (req, res) => {

    Question.getAllQuestions((err, questions) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.render("viewQuestions", {
            questions: questions
        });

    });

};

// ===============================
// Delete Question
// ===============================
exports.deleteQuestion = (req, res) => {

    const id = req.params.id;

    Question.deleteQuestion(id, (err) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.redirect("/questions");

    });

};
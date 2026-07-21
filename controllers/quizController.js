const Quiz = require("../models/quizModel");

// ===============================
// Add Quiz Page
// ===============================
exports.addQuizPage = (req, res) => {

    Quiz.getCategories((err, categories) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.render("addQuiz", {
            categories: categories
        });

    });

};

// ===============================
// Save Quiz
// ===============================
exports.addQuiz = (req, res) => {

    const {
        category_id,
        title,
        description,
        duration,
        total_marks
    } = req.body;

    if (
        !category_id ||
        !title ||
        !description ||
        !duration ||
        !total_marks
    ) {
        return res.send("All fields are required");
    }

    Quiz.addQuiz(
        category_id,
        title,
        description,
        duration,
        total_marks,
        (err) => {

            if (err) {
                console.log(err);
                return res.send("Database Error");
            }

            res.redirect("/quizzes");

        }
    );

};

// ===============================
// View Quizzes
// ===============================
exports.viewQuizzes = (req, res) => {

    Quiz.getAllQuizzes((err, quizzes) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.render("viewQuiz", {
            quizzes: quizzes
        });

    });

};

// ===============================
// Delete Quiz
// ===============================
exports.deleteQuiz = (req, res) => {

    const id = req.params.id;

    Quiz.deleteQuiz(id, (err) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.redirect("/quizzes");

    });

};
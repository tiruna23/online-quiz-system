const db = require("../config/db");

const Question = {

    // ===============================
    // Get All Quizzes
    // ===============================
    getAllQuizzes(callback) {

        const sql = `
            SELECT * FROM quizzes
            ORDER BY id DESC
        `;

        db.query(sql, callback);

    },

    // ===============================
    // Add Question
    // ===============================
    addQuestion(
        quiz_id,
        question,
        option1,
        option2,
        option3,
        option4,
        correct_option,
        marks,
        callback
    ) {

        const sql = `
            INSERT INTO questions
            (
                quiz_id,
                question,
                option1,
                option2,
                option3,
                option4,
                correct_option,
                marks
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                quiz_id,
                question,
                option1,
                option2,
                option3,
                option4,
                correct_option,
                marks
            ],
            callback
        );

    },

    // ===============================
    // View All Questions
    // ===============================
    getAllQuestions(callback) {

        const sql = `
            SELECT
                questions.*,
                quizzes.title
            FROM questions
            INNER JOIN quizzes
            ON questions.quiz_id = quizzes.id
            ORDER BY questions.id DESC
        `;

        db.query(sql, callback);

    },

    // ===============================
    // Get Questions By Quiz
    // ===============================
    getQuestionsByQuiz(quiz_id, callback) {

        const sql = `
            SELECT *
            FROM questions
            WHERE quiz_id = ?
        `;

        db.query(sql, [quiz_id], callback);

    },

    // ===============================
    // Delete Question
    // ===============================
    deleteQuestion(id, callback) {

        const sql = `
            DELETE FROM questions
            WHERE id=?
        `;

        db.query(sql, [id], callback);

    }

};

module.exports = Question;
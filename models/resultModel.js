const db = require("../config/db");

const Result = {

    getAllQuizzes(callback) {
        db.query("SELECT * FROM quizzes ORDER BY id DESC", callback);
    },

    getQuestionsByQuiz(quiz_id, callback) {
        db.query(
            "SELECT * FROM questions WHERE quiz_id = ?",
            [quiz_id],
            callback
        );
    },

    saveResult(user_id, quiz_id, score, total_marks, callback) {

        console.log("Saving Result:", {
            user_id,
            quiz_id,
            score,
            total_marks
        });

        const sql = `
            INSERT INTO results
            (user_id, quiz_id, score, total_marks)
            VALUES (?, ?, ?, ?)
        `;

        db.query(sql, [user_id, quiz_id, score, total_marks], (err, result) => {

            if (err) {
                console.log("MYSQL ERROR =>", err);
                return callback(err);
            }

            console.log("Inserted Successfully");

            callback(null, result);

        });

    }

};

module.exports = Result;
const db = require("../config/db");

const Quiz = {

    // Add Quiz
    addQuiz: (category_id, title, description, duration, total_marks, callback) => {

        const sql = `
            INSERT INTO quizzes(category_id, title, description, duration, total_marks)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(sql, [category_id, title, description, duration, total_marks], callback);

    },

    // Get All Quizzes
    getAllQuizzes: (callback) => {

        const sql = `
            SELECT quizzes.*, categories.category_name
            FROM quizzes
            INNER JOIN categories
            ON quizzes.category_id = categories.id
            ORDER BY quizzes.id DESC
        `;

        db.query(sql, callback);

    },

    // Delete Quiz
    deleteQuiz: (id, callback) => {

        const sql = `
            DELETE FROM quizzes
            WHERE id=?
        `;

        db.query(sql, [id], callback);

    },

    // Get Categories
    getCategories: (callback) => {

        const sql = `
            SELECT * FROM categories
        `;

        db.query(sql, callback);

    }

};

module.exports = Quiz;
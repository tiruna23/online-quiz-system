const db = require("../config/db");

const Category = {

    // Add Category
    addCategory: (category_name, callback) => {

        const sql = `
            INSERT INTO categories(category_name)
            VALUES(?)
        `;

        db.query(sql, [category_name], callback);

    },

    // Get All Categories
    getAllCategories: (callback) => {

        const sql = `
            SELECT * FROM categories
            ORDER BY id DESC
        `;

        db.query(sql, callback);

    },

    // Get Category By Id
    getCategoryById: (id, callback) => {

        const sql = `
            SELECT * FROM categories
            WHERE id=?
        `;

        db.query(sql, [id], callback);

    },

    // Update Category
    updateCategory: (id, category_name, callback) => {

        const sql = `
            UPDATE categories
            SET category_name=?
            WHERE id=?
        `;

        db.query(sql, [category_name, id], callback);

    },

    // Delete Category
    deleteCategory: (id, callback) => {

        const sql = `
            DELETE FROM categories
            WHERE id=?
        `;

        db.query(sql, [id], callback);

    }

};

module.exports = Category;
const Category = require("../models/categoryModel");

// ===============================
// Add Category Page
// ===============================
exports.addCategoryPage = (req, res) => {

    res.render("addCategory");

};

// ===============================
// Save Category
// ===============================
exports.addCategory = (req, res) => {

    const { category_name } = req.body;

    if (!category_name) {
        return res.send("Category Name is Required");
    }

    Category.addCategory(category_name, (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.redirect("/categories");

    });

};

// ===============================
// View Categories
// ===============================
exports.viewCategories = (req, res) => {

    Category.getAllCategories((err, result) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.render("viewCategories", {
            categories: result
        });

    });

};

// ===============================
// Delete Category
// ===============================
exports.deleteCategory = (req, res) => {

    const id = req.params.id;

    Category.deleteCategory(id, (err) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        res.redirect("/categories");

    });

};
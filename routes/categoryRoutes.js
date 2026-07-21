const express = require("express");
const router = express.Router();

const categoryController = require("../controllers/categoryController");

// ===============================
// Add Category
// ===============================
router.get("/add-category", categoryController.addCategoryPage);
router.post("/add-category", categoryController.addCategory);

// ===============================
// View Categories
// ===============================
router.get("/categories", categoryController.viewCategories);

// ===============================
// Delete Category
// ===============================
router.get("/delete-category/:id", categoryController.deleteCategory);

module.exports = router;
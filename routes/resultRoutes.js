const express = require("express");
const router = express.Router();

const { submitQuiz } = require("../controllers/resultController");


// Submit Quiz Route
router.post("/submitQuiz", (req, res) => {

    console.log("========== SUBMIT ROUTE WORKING ==========");

    submitQuiz(req, res);

});


module.exports = router;
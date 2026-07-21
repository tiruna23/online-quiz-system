const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// ===============================
// Register
// ===============================
router.get("/register", authController.registerPage);
router.post("/register", authController.register);

// ===============================
// Login
// ===============================
router.get("/login", authController.loginPage);
router.post("/login", authController.login);

// ===============================
// Logout
// ===============================
router.get("/logout", (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            console.log(err);
            return res.send("Logout Failed");
        }

        res.redirect("/login");

    });

});

module.exports = router;
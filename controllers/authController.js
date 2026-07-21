const User = require("../models/userModel");
const bcrypt = require("bcrypt");

// ===============================
// Register Page
// ===============================
exports.registerPage = (req, res) => {
    res.render("register");
};

// ===============================
// Login Page
// ===============================
exports.loginPage = (req, res) => {
    res.render("login");
};

// ===============================
// Register User
// ===============================
exports.register = (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.send("All fields are required");
    }

    User.findByEmail(email, async (err, result) => {

        if (err) {
            return res.send(err);
        }

        if (result.length > 0) {
            return res.send("Email already exists");
        }

        try {

            const hashedPassword = await bcrypt.hash(password, 10);

            User.createUser(name, email, hashedPassword, (err) => {

                if (err) {
                    return res.send(err);
                }

                res.redirect("/login");

            });

        } catch (error) {

            console.log(error);
            res.send("Something went wrong");

        }

    });

};

// ===============================
// Login User
// ===============================
exports.login = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.send("All fields are required");
    }

    User.findByEmail(email, async (err, result) => {

        if (err) {
            return res.send(err);
        }

        if (result.length === 0) {
            return res.send("Invalid Email");
        }

        const user = result[0];

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.send("Invalid Password");
        }

        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };

        if (user.role === "admin") {
            res.redirect("/admin/dashboard");
        } else {
            res.redirect("/student/dashboard");
        }

    });

};
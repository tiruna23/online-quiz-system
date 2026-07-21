exports.adminDashboard = (req, res) => {

    res.render("adminDashboard", {
        user: req.session.user
    });

};

exports.studentDashboard = (req, res) => {

    res.render("studentDashboard", {
        user: req.session.user
    });

};
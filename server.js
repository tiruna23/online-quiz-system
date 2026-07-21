require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const path = require("path");


require("./config/db");


const app = express();


// Middleware

app.use(bodyParser.urlencoded({ extended:true }));

app.use(express.json());


// Static folder

app.use(express.static(path.join(__dirname,"public")));


// EJS

app.set("view engine","ejs");

app.set("views",path.join(__dirname,"views"));


// Session

app.use(
    session({

        secret: process.env.SESSION_SECRET || "quizsystem123",

        resave:false,

        saveUninitialized:false

    })
);



// Routes

const authRoutes = require("./routes/authRoutes");

const resultRoutes = require("./routes/resultRoutes");

const studentRoutes = require("./routes/studentRoutes");

const quizRoutes = require("./routes/quizRoutes");



app.use("/",authRoutes);

app.use("/",resultRoutes);

app.use("/",studentRoutes);

app.use("/",quizRoutes);



// Home

app.get("/",(req,res)=>{

    res.redirect("/login");

});



// Server

const PORT = process.env.PORT || 3000;


app.listen(PORT,()=>{

    console.log(`🚀 Server Running on http://localhost:${PORT}`);

});
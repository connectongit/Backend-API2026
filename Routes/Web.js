const express = require("express");
const authController = require("../Controllers/authController");
const teacherController = require("../Controllers/teacherController")
const route = express.Router();
const auth = require("../middleware/auth");
const StudentController = require("../Controllers/studentController");


// auth
route.post('/register',authController.register)

route.post('/login', authController.login);


// teacherController
route.post('/addresult',auth,teacherController.addResult)

route.post('/allresult',auth,teacherController.allResults);

//myresult
route.get("/myresult",auth,StudentController.myResults)


module.exports = route;

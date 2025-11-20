// add/view/edit for students

const express = require("express");
const User = require("../models/user");
const Student = require("../models/Students");
const studentRoutes = express.Router();


studentRoutes.post("/add" , async (req , res) => {
    try{
        const data = req.body;
        // add main into user table;
        const user = await User.create({
            name : data.name,
            mobile : data.mobile , 
            email : data.email,
            password : data.password , 
            roleType : data.roleType
        })

        // add into student table with facult id,userid
        const studentDetails = await Student.create({
            dob : data.dob ,
            departmeent : data.departmeent,
            userId : user.id ,
            facultId : data.facultId
        })
        return res.status(201).json({...user.dataValues , ...studentDetails.dataValues})

    }catch(err){
        console.log("error while creating student");
        return res.status(500).json(err);
    }
})


// get profile 
studentRoutes.get("/profile/:id" , async (req , res) => {
    try{
        const id = req.params.id // id student table
        const profile = await Student.findOne({ where : { id } , include : "user"});
        console.log("profiles" , profile);    

    }catch(err){
        console.log(err);
        return res.status(500).json(err);
    }
})


module.exports = studentRoutes;
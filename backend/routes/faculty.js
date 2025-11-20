// add/view/edit for facult
const express = require("express");
const User = require("../models/user");
const Faculty = require("../models/faculty");
const Student = require("../models/Students");
const facultyRoutes = express.Router();

// faculty edit
facultyRoutes.patch("/edit/:id", async (req, res) => {
  try {
    const id = req.params.id; // this is userId from user table
    const data = req.body;
    // if user is exit or not
    const user = await User.findOne({ where: { id } });

    if (user) {
      // updated into User Table
      const updatedDetails = await User.update(data , { where : { id }});
      return res.status(204).json("successfully updated !!");
    }
    return res.status(204).json("No user Id ");
  } catch (err) {
    console.log("error while updaing faculty");
    return res.status(500).json(err);
  }
});


// stundents list by faculty id - (facult login user id)
facultyRoutes.get("/stundents/:facultyId" , async (req , res) => {
    try{
        const facultyId = req.params.facultyId;
        const stundents = await Student.findAll({ where : { facultyId } , include : [{ model : User }]})
        return res.status(200).json(stundents);
    }catch(err){
        console.log("error" , err);
        return res.status(500).json(err);
    }
})
module.exports = facultyRoutes;

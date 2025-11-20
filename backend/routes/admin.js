const express = require("express");
const User = require("../models/user");
const routes = express.Router();
const jwt = require("jsonwebtoken");
const Faculty = require("../models/faculty");
const Student = require("../models/Students");

routes.get("/users", async (req, res) => {
  try {
    const users = await User.findAll();
    console.log(users);
    return res.status(200).json(users);
  } catch (err) {
    console.log("while fetching the users error", err);
    return res.status(500).json(err);
  }
});

routes.delete("/user/id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findOne({ where: { id } });
    

    if (user) {
      await User.destroy({ where: { id } });
      return res.status(200).json("successfully deleted");
    }

    return res.status(404).json("Not found User with Id", id);
  } catch (err) {
    console.log("error while deleting", err);
    return res.status(500).json(err);
  }
});

// get all faculty list
routes.get("/faculties" , async (req , res) => {
    try{
        const faculties = await Faculty.findAll({
            include : [{ model : User }]
        })
        return res.status(200).json(faculties);
    }catch(err){
        return res.json(err);
    }
})


routes.get("/students" , async (req , res) => {
    try{
        const faculties = await Student.findAll({
            include : 'User'
        })
        return res.status(200).json(faculties);
    }catch(err){
        return res.json(err);
    }
})

routes.post("/approval", async (req, res) => {
  try {
    const { facultyId, isApproved } = req.body;

    await Faculty.update(
      { isApproved },
      { where: { id: facultyId } }
    );

    return res.json({ message: "Faculty updated" });
  } catch (err) {
    return res.status(500).json(err);
  }
});


module.exports = routes;

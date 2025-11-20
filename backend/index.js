require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./sequelize");
const User = require("./models/user");
const Faculty = require("./models/faculty");
const Student = require("./models/Students");
const studentRoutes = require("./routes/students");
const facultyRoutes = require("./routes/faculty");
const routes = require("./routes/admin");
const authentication = require("./middlerwear/auth");
const roleAuth = require("./middlerwear/roleAuth");
const jwt = require("jsonwebtoken");


// user - [facult , student] (one - one)
User.hasOne(Faculty , { foreignKey : 'userId'});
User.hasOne(Student , { foreignKey : 'userId'});
Faculty.belongsTo(User , { foreignKey : 'userId'});
Student.belongsTo(User , { foreignKey : 'userId'});


// faculty - student (one - many)
Faculty.hasMany(Student , { foreignKey : 'facultId' });
Student.belongsTo(Faculty , { foreignKey : 'facultId' });

const app = express();

app.use(cors());
app.use(express.json());

app.use("/admin" , authentication , roleAuth(["a"]) ,  routes);
app.use("/faculty", authentication , roleAuth(["f"]) , facultyRoutes);
app.use("/students", authentication , roleAuth(["s"]) , studentRoutes);


// login
app.post("/login", async (req, res) => {
  try {
    const data = req.body;

    // check if user is it into db or not
    const user = await User.findOne({ where: { email: data.email } });

    if (!user) {
      return res.json("user not found");
    }

    if (user.password != data.password) {
      return res.status(400).json({ message: "Password is worng" });
    }

    // faculty approval check
    if (user.roleType == "f") {
      const faculty = await Faculty.findOne({ where: { userId: user.id } });
      if (!faculty.isApproved) {
        return res
          .status(401)
          .json({ message: "Faculty not approved by admin" });
      }
    }

    const token = jwt.sign(
      { email: user.email, roleType: user.roleType },
      "secretKey"
    );


    return res.status(200).json({
      message: "Login Successful",
      token,
      userInfo: { roleType: user.roleType, userId: user.id },
    });
  } catch (err) {
    return res.json(err);
  }
});


// facult sign up
facultyRoutes.post("/faculty-signup", async (req, res) => {
  try {
    const data = req.body;
    // add main into user table;
    const user = await User.create({
      name: data.name,
      mobile: data.mobile,
      email: data.email,
      password: data.password,
      roleType: "f",
    });

    // add into student table with facult id,userid
    const facultyDetails = await Faculty.create({
      isApproved: false,
      userId: user.id,
    });
    return res
      .status(201)
      .json({ ...user.dataValues, ...facultyDetails.dataValues });
  } catch (err) {
    console.log("error while creating faculty");
    return res.status(500).json(err);
  }
});



sequelize.sync().then(() => console.log("All tables synced")).catch(err => console.log("err" , err));


app.listen(4000 , () => {
    console.log("server is running on port 4000");
})



// Create Signup Process for faculty - Name, email, mobile, password 
// Log in with mobile or email (for all users)
// Approve from admin - after signing, the admin will approve the faculty, 
// then only the user can log in -  Faculty will sign up and then will add 
// students - name, password , email, mobile, dob, department (studetn also login)


// user table - (mobile, email,name,password,roletype) -- main table where users will store with roletype

// tables - faculty table (mobile , approved (true , false))  user - faculty (one to one)
// student table (email , mobile , dob , department , facultId )  user - student (one to many)

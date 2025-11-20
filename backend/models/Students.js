const { DataTypes } = require("sequelize");
const sequelize = require("../sequelize");

const Student = sequelize.define("Students" , {
    dob : {
        type : DataTypes.STRING
    },
    department : {
        type : DataTypes.STRING
    }
})

module.exports = Student;
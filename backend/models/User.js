const { DataTypes } = require("sequelize");
const sequelize = require("../sequelize");

const User = sequelize.define("User" , {
    email : {
        type : DataTypes.STRING,
        unique : true,
        allowNull : false
    },
    mobile : {
        type : DataTypes.STRING,
        allowNull : false
    },
    name : {
        type : DataTypes.STRING , 
        allowNull : false
    },
    password : {
        type : DataTypes.STRING ,
        allowNull : false
    },
    roleType : {
        type : DataTypes.ENUM('a' , 'f' , 's'), 
        allowNull : false
    }
})

module.exports = User;
const { DataTypes } = require("sequelize");
const sequelize = require("../sequelize");

const Faculty = sequelize.define(
  "faculty",
  {
    isApproved: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  }
);

module.exports = Faculty;

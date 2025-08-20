'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class studentdb extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }

  const {v4:uuidv4} = require("uuid")

  studentdb.init({
    id:{type:DataTypes.UUID,primaryKey:true,defaultValue:uuidv4},
    fullName: DataTypes.STRING,
    class: DataTypes.STRING,
    classTeacher: DataTypes.STRING,
    age: DataTypes.INTEGER,
    sex: DataTypes.STRING,
    
  }, {
    sequelize,
    modelName: 'studentdb',
  });
  return studentdb;
};
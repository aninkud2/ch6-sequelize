'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class studentScore extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.belongsTo(models.studentdb,{foreignKey:"studentId" ,as:"studentdb"})
    }
  }

    const {v4:uuidv4} = require("uuid")

  studentScore.init({
        id:{type:DataTypes.UUID,primaryKey:true,defaultValue:uuidv4},

    punctuality: DataTypes.INTEGER,
    present: DataTypes.BOOLEAN,
    absent: DataTypes.BOOLEAN,
    totalScore: DataTypes.INTEGER,
    studentId:{type:DataTypes.UUID}
  }, {
    sequelize,
    modelName: 'studentScore',
  });
  return studentScore;
};
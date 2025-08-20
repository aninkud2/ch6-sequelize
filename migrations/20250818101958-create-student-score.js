'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('studentScores', {
      id: {
        allowNull: false,

        primaryKey: true,
        type: Sequelize.UUID,
        default:Sequelize.UUID
      },
      
      punctuality: {
        type: Sequelize.INTEGER
      },
      present: {
        type: Sequelize.BOOLEAN
      },
      absent: {
        type: Sequelize.BOOLEAN
      },
      totalScore: {
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('studentScores');
  }
};
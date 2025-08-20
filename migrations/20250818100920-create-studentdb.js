'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('studentdbs', {
      id: {
        allowNull: false,
       
        primaryKey: true,
        type: Sequelize.UUID,
        default:Sequelize.UUID
      },
      fullName: {
        type: Sequelize.STRING
      },
      class: {
        type: Sequelize.STRING
      },
      classTeacher: {
        type: Sequelize.STRING
      },
      age: {
        type: Sequelize.INTEGER
      },
      sex: {
        type: Sequelize.STRING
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
    await queryInterface.dropTable('studentdbs');
  }
};
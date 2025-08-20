'use strict';

const { FOREIGNKEYS } = require('sequelize/lib/query-types');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('studentScores', 'studentId', {
      type: Sequelize.UUID,
      allowNull: true,
      references:{model:"studentdbs",key:"id"} // Adjust as needed
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('studentScores', 'studentId');
  },
};
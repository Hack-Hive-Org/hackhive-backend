'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('questions', {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      description: {  // Problem statement
        type: Sequelize.TEXT,
        allowNull: false,
      },
      examples: { // e.g. [{input: "2\n3", output: "5"}]
        type: Sequelize.ARRAY(Sequelize.JSON),
        allowNull: true,
      },
      test_cases: { // hidden test cases [{input:"...", output:"..."}]
        type: Sequelize.ARRAY(Sequelize.JSON),
        allowNull: false,
      },
      constraints: { // e.g. ["1 <= n <= 10^5"]
        type: Sequelize.ARRAY(Sequelize.STRING),
        allowNull: true,
      },
      difficulty: {
        type: Sequelize.ENUM("easy", "medium", "hard"),
        allowNull: false,
      },
      tags: { // e.g. ["arrays", "dp", "binary search"]
        type: Sequelize.ARRAY(Sequelize.STRING),
        allowNull: true,
      },
      attempted: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      solved: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      accuracy: { // derived as (solved / attempted) * 100
        type: Sequelize.FLOAT,
        defaultValue: 0.0,
      },
      createdBy: { // foreign key to Users
        type: Sequelize.UUID,
        allowNull: true,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      }
    }); 
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('questions');
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};

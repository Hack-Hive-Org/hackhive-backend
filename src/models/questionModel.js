const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Questions extends Model {
    static associate(models) {
      // Example: Questions.hasMany(models.Submission)
    }
  }

  Questions.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT, // Problem statement
        allowNull: false,
      },
      examples: {
        type: DataTypes.ARRAY(DataTypes.JSON), 
        // e.g. [{input: "2\n3", output: "5"}]
        allowNull: true,
      },
      test_cases: {
        type: DataTypes.ARRAY(DataTypes.JSON), 
        // hidden test cases [{input:"...", output:"..."}]
        allowNull: false,
      },
      constraints: {
        type: DataTypes.ARRAY(DataTypes.STRING), 
        // e.g. ["1 <= n <= 10^5"]
        allowNull: true,
      },
      difficulty: {
        type: DataTypes.ENUM("easy", "medium", "hard"),
        allowNull: false,
      },
      tags: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        // e.g. ["arrays", "dp", "binary search"]
        allowNull: true,
      },
      attempted: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      solved: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      accuracy: {
        type: DataTypes.FLOAT, 
        defaultValue: 0.0,
        // derived as (solved / attempted) * 100
      },
      createdBy: {
        type: DataTypes.UUID, // foreign key to Users
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Questions",
      tableName: "questions",
      timestamps: true, // adds createdAt & updatedAt
    }
  );

  return Questions;
};

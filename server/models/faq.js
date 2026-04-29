module.exports = (sequelize, DataTypes) => {
  const FAQ = sequelize.define("FAQ", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    question: {
      type: DataTypes.TEXT,
      allowNull: false
    },

    answer: {
      type: DataTypes.TEXT,
      allowNull: false
    },


  });

  return FAQ;
};
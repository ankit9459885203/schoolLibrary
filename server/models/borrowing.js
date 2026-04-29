module.exports = (sequelize, DataTypes) => {
  const Borrowing = sequelize.define("Borrowing", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    bookId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    borrowDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    returnDate: {
      type: DataTypes.DATE,
      allowNull: true
    }
  });

  Borrowing.associate = (models) => {
    Borrowing.belongsTo(models.User, {
      foreignKey: "userId"
    });

    Borrowing.belongsTo(models.Book, {
      foreignKey: "bookId"
    });
  };

  return Borrowing;
};
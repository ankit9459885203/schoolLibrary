module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },

    password: {
  type: DataTypes.STRING,
  allowNull: false
},
    role: {
      type: DataTypes.ENUM( "student" , "librarian" , "subadmin"),
      allowNull: false
    },
        image: {
      type: DataTypes.STRING
      // store image URL or file path
    },

       isBlocked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    

  });

  User.associate = (models) => {
    User.hasMany(models.Borrowing, {
      foreignKey: "userId"
    });

    User.hasMany(models.UserPermission, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});


  };

  return User;
};
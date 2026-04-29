
module.exports = (sequelize, DataTypes) => {
  const UserPermission = sequelize.define(
    "UserPermission",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      module: {
        type: DataTypes.STRING, // "users", "books", "borrowings", etc.
        allowNull: false,
      },

      canCreate: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },

      canReadAll: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },

      canReadById: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },

      canUpdate: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },

      canDelete: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },

       dashboard: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },


       cms: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      
      canBlock: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },

      

      canUnblock: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
  
      indexes: [
        {
          unique: true,
          fields: ["userId", "module"], 
        },
      ],
    }
  );

 
  UserPermission.associate = (models) => {
    UserPermission.belongsTo(models.User, {
      foreignKey: "userId",
      onDelete: "CASCADE",
    });
  };

  return UserPermission;
};
const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../database.js');

class Like extends Model {}

Like.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    postId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'posts', 
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      }

    },{
        sequelize,
        modelName: 'Like',
        timestamps: true,   
});

module.exports = { Like };
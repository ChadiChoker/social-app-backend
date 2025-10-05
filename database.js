const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('login_app', 'root', 'Root123', {
    host: 'localhost',
    port: '3306',
    dialect: 'mysql'
});

async function connectDb() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

module.exports = { sequelize, connectDb };

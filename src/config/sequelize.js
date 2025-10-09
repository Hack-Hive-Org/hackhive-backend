const {Sequelize} = require("sequelize");
require("dotenv").config();

const env = process.env.NODE_ENV || "development";
const config = require("../config/config.json")[env];
let sequelize;

if(typeof config.logging === "undefined"){
    config.logging = process.env.SEQ_LOG === "true" ? console.log : false;
}

if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
}else{
    sequelize = new Sequelize(config.database, config.username, config.password, config);
}

module.exports = { sequelize };
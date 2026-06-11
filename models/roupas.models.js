const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Roupas = sequelize.define(
    'Roupas',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nome: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false 
        },
        descricao: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }
);

module.exports = Roupas;
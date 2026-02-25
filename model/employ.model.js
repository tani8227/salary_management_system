import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Emply = sequelize.define('Emply',
    {
        name:
        {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email:
        {
            type: DataTypes.STRING,
            allowNull: false,
        },
        mobile:
        {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        address:
        {
            type: DataTypes.STRING,
            allowNull: false,
        },
        base_salary:
        {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        password:
        {
            type: DataTypes.STRING,
        },
        role:
        {
            type: DataTypes.STRING,
            allowNull: false,
        }
    },
    {
        timestamps: true,
    });

export default Emply;
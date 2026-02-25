import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Slry = sequelize.define("Slry",
    {
        emplyId:
        {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        date:
        {
            type: DataTypes.DATE,
            allowNull: false,
        },
        total_working_days:
        {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        total_leave_taken:
        {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        overtime:
        {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        total_salary_made:
        {
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    }, { timestamps: true });

export default Slry;
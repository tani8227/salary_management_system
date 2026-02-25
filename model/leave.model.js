import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Leave = sequelize.define('Leave',
    {
        emplyId:
        {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        total_days: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        leave_start_date:
        {
            type: DataTypes.DATE,
            allowNull: false,
        },
        leave_end_date:
        {
            type: DataTypes.DATE,
            allowNull: false,
        },
    }, { timestamps: true });


export default Leave;
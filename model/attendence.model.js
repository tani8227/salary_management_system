import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Attendence = sequelize.define('Attendence',
    {
        name:
        {
            type:DataTypes.STRING,
            allowNull:false
        },
        emplyId:
        {
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        work_date:
        {
            type:DataTypes.DATE,
            allowNull:false,
        },
        daily_hours:
        {
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        over_time:
        {
            type:DataTypes.INTEGER,
            allowNull:false,
        },
    },{timestamps:true});

    export default Attendence;
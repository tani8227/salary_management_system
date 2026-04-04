import { Sequelize } from "sequelize"
import dotenv from "dotenv";
dotenv.config();


const sequelize = new Sequelize(`${process.env.DATABASE_NAME}`, `${process.env.DATABASE_USERNAME}`, `${process.env.DATABASE_PASSWORD}`,
    {

        host: 'localhost',
        logging: false,
        dialect: "mysql",
        pool: { max: 5, min: 0, idle: 10000 }
    });

const DB = async () => {
    try {
        const db = await sequelize.authenticate();
        console.log("connect to db");
    } catch (error) {
        console.log("Error in connecting to db ", error);
    }
}

export { DB, sequelize };

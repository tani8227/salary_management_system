import cron from "node-cron";
import { calculateSalary } from "./calculate_salary.js";
export default cron.schedule('0 0 2 * *', async () => {
    try {
        console.log('Running every 2nd day of the month');
        await calculateSalary();
    } catch (error) {
        console.error("Cron Error:", error);
    }
});

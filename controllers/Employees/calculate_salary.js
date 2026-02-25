import db from "../../model/index.model.js";
import { Op } from "sequelize";

const Emply = db.Emply;
const Attendence = db.Attendence
const Leave = db.Leave;
const Slry = db.Slry



export const calculateSalary = async () => {
    try {

        const defaultStartDate = new Date();
        const defaultEndDate = new Date();
        const formattedDate = defaultStartDate.toISOString().split('T')[0];
        const formattedEndDate = defaultEndDate.toISOString().split('T')[0];


        const startDate = new Date(defaultStartDate.getFullYear(), defaultStartDate.getMonth() - 1, 2).toISOString().split('T')[0];
        const endDate = new Date(defaultEndDate.getFullYear(), defaultEndDate.getMonth() + 1, 1).toISOString().split('T')[0];

        const firstDay = startDate.split('-')[2];
        const lastDay = endDate.split('-')[2];

        const totalWorkingDays = Number(lastDay) - Number(firstDay) + 1-4;
        const allEmployee = await Emply.findAll({});
        
        const allData = await Promise.all(allEmployee.map(async (emp) => {
            
            const leaveTaken = await Leave.findAll(
                {
                    where:
                    {
                        emplyId:emp.id ,
                        createdAt: {
                            [Op.between]: [startDate, endDate]
                        }
                    }
                })

            const attendcence = await Attendence.findAll(
                {
                    where:
                    {
                        emplyId: emp.id,
                        work_date: {
                            [Op.between]: [startDate, endDate]
                        }
                    }
                });
            const overTime = attendcence.reduce((acc, curVal) => acc + curVal.over_time, 0);
            const Total_salary = ((Number(emp.base_salary) / totalWorkingDays) * (attendcence.length - leaveTaken.length)) + (Number(overTime) / 8);
            const createSalary = await Slry.create(
                {
                    emplyId: emp.id,
                    date: formattedDate,
                    total_working_days: totalWorkingDays,
                    total_leave_taken: leaveTaken.length,
                    overtime: overTime,
                    total_salary_made: Total_salary,
                })
            if (createSalary) {
                
                console.log("salaray created on :", formattedDate);
            }
            
            return attendcence;
        }));
        
    } catch (error) {
        req.flash('error', "error in creating salary")
        console.error('Error Calculating Salary:', error);
    }
}



import Emply from "../../model/employ.model.js";
import db from "../../model/index.model.js";

const Slry = db.Slry;



export const createSalaryPage = async (req, res) => {
    try {
        const allEmployee = await Emply.findAll({});
        if (allEmployee) {
            return res.render('create_salary_page', {
                title: 'create-salary-page',
                emply: allEmployee
            });
        }
    } catch (error) {
        return res.redirect('/api/v1/admin/salary/create-salary-page')
    }
};


export const createSalary = async (req, res) => {
    try {
        const { date, total_working_days, total_leave_taken, overtime, total_salary_made } = req.body;
        
        const slry = await Slry.create(
            {
                emplyId: req.body.empId,
                date: date,
                total_working_days: total_working_days,
                total_leave_taken: total_leave_taken,
                overtime: overtime,
                total_salary_made: total_salary_made,
            })
        if (slry) {
            return res.redirect("/api/v1/admin/dashboard");
        }
    } catch (error) {
        return res.redirect("/api/v1/admin/salary/create-salary")
    }
}






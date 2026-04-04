import db from "../../model/index.model.js";
import { Op } from "sequelize";


const Attendence = db.Attendence;
const Emply = db.Emply;


export const employeeSignUpPage = async (req, res) => {
    return res.render('employee_sign_up', {
        title: 'admin-registration'
    });
};

export const employeeSignInPage = async (req, res) => {
    return res.render('employee_sign_in', {
        title: 'admin-login'
    });
};


export const createEmployeePage = async (req, res) => {
    return res.render('add_employee_page', {
        title: 'add-employee-page'
    });
};


export const employeeDashBoard = async (req, res) => {

    try {
        const defaultStartDate = new Date();
        const defaultEndDate = new Date();
        const formattedDate = defaultStartDate.toISOString().split('T')[0];
        const formattedEndDate = defaultEndDate.toISOString().split('T')[0];

        const startDate = new Date(defaultStartDate.getFullYear(), defaultStartDate.getMonth(), 2).toISOString().split('T')[0];
        const endDate = new Date(defaultEndDate.getFullYear(), defaultEndDate.getMonth() + 1, 1).toISOString().split('T')[0];

        const firstDay = startDate.split('-')[2];
        const lastDay = endDate.split('-')[2];

        const totalDays = Number(lastDay) - Number(firstDay) + 1 - 4;
       

        const emply = await Attendence.findAll(
            {
                include:
                {
                    model: Emply,
                },
                where:
                {
                    emplyId: req.user.id,
                    work_date:
                    {
                        [Op.between]: [startDate, endDate]
                    }

                },
            });
        if (emply) {
            const percentage = ((emply.length / totalDays) * 100).toFixed(2);

            return res.render('employees_dashboard',
                {
                    title: "employee-dashboard",
                    emply: emply,
                    startDate: startDate,
                    endDate: endDate,
                    percentage: percentage,
                });
        }

    } catch (error) {
        return res.redirect('/api/v1/employee/sign_in');
    }
}

export const filterDate = async (req, res) => {
    try {

        const { startDate, endDate } = req.body;

        const emply = await Attendence.findAll(
            {
                include:
                {
                    model: Emply,
                },
                where:
                {
                    emplyId: req.user.id,
                    work_date:
                    {
                        [Op.between]: [new Date(startDate), new Date(endDate)]
                    }

                },
            });

        if (emply && emply.length > 0) {
            const percentage = ((emply.length / totalDays) * 100).toFixed(2);

            return res.render('employees_dashboard',
                {
                    title: "employee-dashboard",
                    emply: emply,
                    startDate: startDate,
                    endDate: endDate,
                    percentage: percentage,
                });
        } else {
            return res.render('employees_dashboard',
                {
                    title: "employee-dashboard",
                    emply: emply,
                    startDate: startDate,
                    endDate: endDate,

                });
        }
    } catch (error) {

        return res.redirect('/api/v1/employee/sign_in');
    }
}



export const employeeAttendencePage = async (req, res) => {

    try {
        if (req.user && req.user.role !== 'admin') {
            const defaultDate = new Date();
            const formattedDate = defaultDate.toISOString().split('T')[0];
            const emply = await Emply.findOne(
                {
                    where:
                    {
                        id: req.user.id
                    }
                });
                return res.render('employee_attendence_page',
                    {
                        title: 'employee-attendcence-page',
                        emply: emply,
                        date: formattedDate
                    });
                } else {
                    return res.redirect('/api/v1/admin/dashboard');
                }
            } catch (error) {
                 req.flash('error employee not found !!!')
                 return res.redirect('/api/v1/employee/sign_in');
            }
}

export const submitAttendence = async (req, res) => {
    try {
        const { name, daily_hours, work_date, over_time } = req.body
        const attendcence = await Attendence.create(
            {
                name: name,
                emplyId: req.user.id,
                work_date: work_date,
                daily_hours: daily_hours,
                over_time: over_time,
            })
        if (attendcence) {
            req.flash('success', "attendence submitted successfully")
            return res.redirect('/api/v1/employee/dashboard');
        }
    } catch (error) {
        req.flash('error', "error in submitting attendence ")
        return res.redirect('/api/v1/employee/attendence-page');
    }
}


export const employeeLeavePage = async (req, res) => {
    if (req.user && req.user.role !== 'admin') {
        return res.render('employee_leave_page',
            {
                title: 'employee-leave-page'
            })
    } else {
        return res.redirect('/api/v1/employee/sign_in');
    }
}



export const applyLeave = async (req, res) => {
    try {

        const { total_days, leave_start_date, leave_end_date } = req.body;
        const attendence = await Attendence.create(
            {
                emplyId: req.user.id,
                total_days: total_days,
                leave_start_date: leave_start_date,
                leave_end_date: leave_end_date
            });
        if (attendence) {
            req.flash('success', "leave submitted successfully")
            return res.redirect('/api/v1/employee/leave-page')
        }
    } catch (error) {
        req.flash('error', "error in submitting leave")
        return res.redirect('/api/v1/employee/dashboard')
    }
}
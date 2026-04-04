import db from "../../model/index.model.js"
import { Op } from "sequelize";


const Emply = db.Emply;
const Attendence = db.Attendence;




export const adminSignUpPage = async (req, res) => {
    return res.render('admin_sign_up', {
        title: 'admin-registration'
    });
};


export const adminSignInPage = async (req, res) => {
    return res.render('admin_sign_in', {
        title: 'admin-login'
    });
};


export const createEmployeePage = async (req, res) => {

    return res.render('create_employee_page',
        {
            title: "create-employee-page",
        })

}


export const createEmployee = async (req, res) => {
    try {
        const { name, email, mobile, address, base_salary, password, role } = req.body;
        
        const emply= await Emply.findOne(
            {
                where:
                {
                    email:email
                }
            });

        if (emply && req.user && req.user.role == 'admin') {
            const newEmply = await Emply.create(
                {
                    name: name,
                    email: email,
                    mobile: mobile,
                    address: address,
                    base_salary: base_salary,
                    password: password,
                    role: role,

                });
            if (newEmply) {
                req.flash('success', "employee created successfully")
                return res.redirect('/api/v1/admin/dashboard');
            }
        } else {

            req.flash('error', "user not authenticated ")
            return res.redirect('/api/v1/admin/sign_in');
        }
    } catch (error) {
        req.flash('error', "error in creating employee")
        return res.redirect('/api/v1/admin/create-employee-page');
    }
}


export const adminDashBoard = async (req, res) => {
    try {


        const count = await Emply.count();
        const defaultStartDate = new Date();
        const defaultEndDate = new Date();
        const formattedDate = defaultStartDate.toISOString().split('T')[0];
        const formattedEndDate = defaultEndDate.toISOString().split('T')[0];

        const startDate = new Date(defaultStartDate.getFullYear(), defaultStartDate.getMonth(), 2).toISOString().split('T')[0];
        const endDate = new Date(defaultEndDate.getFullYear(), defaultEndDate.getMonth() + 1, 1).toISOString().split('T')[0];

        const firstDay = startDate.split('-')[2];
        const lastDay = endDate.split('-')[2];

        const totalDays = Number(lastDay) - Number(firstDay) + 1;

        const allEmployee = await Emply.findAll(
            {
                include:
                {
                    model: Attendence
                },
                where:
                {
                    createdAt:
                    {
                        [Op.between]: [startDate, endDate],
                    }
                }
            });

        if (allEmployee) {
            return res.render('admin_dashboard',
                {
                    title: "admin-dashboard",
                    emply: allEmployee,
                    emplyCount: count,
                    startDate: startDate,
                    endDate: endDate,
                    totalDays: totalDays,
                });
        }
    } catch (error) {
        return res.redirect("/api/v1/admin/dashboard");
    }
}


export const filterDate = async (req, res) => {
    try {
        const count = await Emply.count();
        const { startDate, endDate } = req.body;
        // console.log(startDate, endDate);
        const defaultStartDate = new Date();
        const defaultEndDate = new Date();
        const formattedDate = defaultStartDate.toISOString().split('T')[0];
        const formattedEndDate = defaultEndDate.toISOString().split('T')[0];

        const customStartDate = new Date(defaultStartDate.getFullYear(), defaultStartDate.getMonth(), 2).toISOString().split('T')[0];
        const customEndDate = new Date(defaultEndDate.getFullYear(), defaultEndDate.getMonth() + 1, 1).toISOString().split('T')[0];

        const firstDay = startDate.split('-')[2];
        const lastDay = endDate.split('-')[2];

        const totalDays = Number(lastDay) - Number(firstDay) + 1;

        const emply = await Emply.findAll(
            {
                include:
                {
                    model: Attendence,
                },
                where:
                {
                    createdAt:
                    {
                        [Op.between]: [new Date(startDate), new Date(endDate)]
                    }

                },
            });
        // console.log(totalDays);
        return res.render('admin_dashboard',
            {
                title: "admin-dashboard",
                emply: emply,
                startDate: startDate,
                endDate: endDate,
                totalDays: totalDays,
                emplyCount: count,
            });


    } catch (error) {

        return res.redirect('/api/v1/employee/sign_in');
    }
}

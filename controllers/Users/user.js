import { where } from "sequelize";
import db from "../../model/index.model.js"

const User = db.User;


export const signUp = async (req, res) => {
    try {

        const { name, email, role, password } = req.body;

        if (!name || !email || !role || !password) {
            return res.redirect("/api/v1/admin/sign_up");
        } else {
            const user = await User.findOne(
                {
                    where:
                    {
                        email: email
                    }
                });
            if (user) {
                if (user.role == 'admin') {

                    return res.redirect("/api/v1/admin/sign_in");
                } else {
                    return res.redirect("/api/v1/employee/sign_in");
                }
            } else {
                if (user && user.role == 'admin') {

                    const newAdmin = await User.create(
                        {
                            name: name,
                            email: email,
                            role: role,
                            password: password,
                        });
                    if (newAdmin) {
                        req.flash('success', "sign up successfully")
                        return res.redirect("/api/v1/admin/sign_in");
                    }
                } else {
                    const newUser = await User.create(
                        {
                            name: name,
                            email: email,
                            role: role,
                            password: password,
                        });
                    if (newUser) {
                        req.flash('success', "sign up successfully")
                        return res.redirect("/api/v1/employee/sign_in");
                    }
                }
            }
        }
    } catch (error) {
        return res.redirect('/');
    }
}

export const signIn = (req, res) => {
    const { role } = req.body;
      
    req.flash('success', "login successfully");
    if (role == 'admin') {
        
        return res.redirect('/api/v1/admin/dashboard');
    }
    if (role == 'employee') {
        return res.redirect('/api/v1/employee/dashboard');

    }
}



export const Logout = async (req, res) => {
    req.flash('success', "logout  successfully");
    req.logout((err) => {
        if (err) {
            req.flash('error', "error in logout");
            return res.redirect('back');
        }
    })
    
    return res.redirect('/');
}
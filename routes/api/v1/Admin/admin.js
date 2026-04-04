import express from "express";
const adminRouter = express.Router();
import passport from "../../../../config/passport.js"
import salaryRouter from "./salaray.js";
import * as adminController from "../../../../controllers/Admin/admin_controller.js";


adminRouter.use('/salary', salaryRouter);
adminRouter.get('/sign_up', adminController.adminSignUpPage);
adminRouter.get('/sign_in', adminController.adminSignInPage);
adminRouter.get('/dashboard', passport.checkAuthentication, adminController.adminDashBoard);
adminRouter.get('/create-employee-page', passport.checkAuthentication, adminController.createEmployeePage);
adminRouter.post('/create-employee', passport.checkAuthentication , adminController.createEmployee);
adminRouter.post('/filter-date', passport.checkAuthentication, adminController.filterDate);



export default adminRouter;
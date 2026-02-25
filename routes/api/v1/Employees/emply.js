import express from "express";
const emplyRouter = express.Router();
import passport from "../../../../config/passport.js"
import * as emplyController from "../../../../controllers/Employees/employees_controller.js"
import * as salaryController from "../../../../controllers/Employees/calculate_salary.js"


emplyRouter.get('/sign_up', emplyController.employeeSignUpPage);
emplyRouter.get('/sign_in', emplyController.employeeSignInPage);
emplyRouter.get('/dashboard', passport.checkAuthentication, emplyController.employeeDashBoard);
emplyRouter.get('/leave-page', passport.checkAuthentication, emplyController.employeeLeavePage);
emplyRouter.post('/apply-leave', passport.checkAuthentication, emplyController.applyLeave);
emplyRouter.get('/attendence-page', passport.checkAuthentication, emplyController.employeeAttendencePage);
emplyRouter.post('/submit-attendence', passport.checkAuthentication, emplyController.submitAttendence);
emplyRouter.post('/filter-date', passport.checkAuthentication, emplyController.filterDate);
emplyRouter.get('/calculate-salary', salaryController.calculateSalary);




export default emplyRouter;
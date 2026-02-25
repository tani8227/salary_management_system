import express from "express";
const salaryRouter = express.Router();
import passport from "../../../../config/passport.js"
import * as salaryController from "../../../../controllers/Admin/salary_controller.js"


salaryRouter.get("/create-salary-page", passport.checkAuthentication, salaryController.createSalaryPage);
salaryRouter.post("/create-salary", passport.checkAuthentication, salaryController.createSalary);


export default salaryRouter;


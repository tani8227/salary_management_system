import express from "express";
const v1Router = express.Router();
import userRouter from "./user/user.js";
import emplyRouter from "./Employees/emply.js";
import adminRouter from "./Admin/admin.js"



v1Router.use('/user', userRouter);
v1Router.use('/employee', emplyRouter);
v1Router.use('/admin', adminRouter);



export default v1Router;
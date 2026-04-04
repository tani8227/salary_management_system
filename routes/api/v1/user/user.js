import express from "express";
const userRouter = express.Router();
import passport from "../../../../config/passport.js"
import * as userController from "../../../../controllers/Users/user.js"


userRouter.post('/sign-up', userController.signUp)
userRouter.post('/sign-in', passport.authenticate('local',{failureRedirect:"/"}), userController.signIn)
userRouter.get('/log-out', passport.checkAuthentication, userController.Logout)


export default userRouter;
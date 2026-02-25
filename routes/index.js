import express from "express";
const router = express.Router();
import apiRouter from "./api/index.js";
import paasport from "../config/passport.js"
import * as homeController from "../controllers/Users/home.js";

router.get("/", paasport.checkAuthentication, homeController.homePage)
router.use("/api", apiRouter)


export default router;
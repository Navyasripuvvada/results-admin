import express  from "express";
import {authmiddleware} from "../middleware/authmiddleware"
import { adminLoginController,adminRegisterController,createResultcontroller,getAllResultcontroller,getByIdResultcontroller,updateResultcontroller,deleteResultcontroller } from "../controllers/admincontroller";
const router = express.Router();
router.post("/login",adminLoginController);
router.post("/register",adminRegisterController)
router.post("/results",authmiddleware,createResultcontroller);
router.get("/results",authmiddleware,getAllResultcontroller);
router.get("/results/:id",authmiddleware,getByIdResultcontroller);
router.put("/results/:id",authmiddleware,updateResultcontroller);
router.delete("/results/:id",authmiddleware,deleteResultcontroller)
export default router;


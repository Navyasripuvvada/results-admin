import express from "express";
import { userResultscontroller } from "../controllers/usercontrollers";
const router = express.Router();
router.get("/results/:hallticket_number",userResultscontroller)
export default router;
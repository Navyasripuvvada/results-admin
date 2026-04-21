import { Request,Response } from "express";
import { userResults } from "../services/userservices";
export const userResultscontroller = async(req:Request,res:Response)=>{
    try{
        const{hallticket_number} =req.params;
        const result = await userResults(hallticket_number as string)

        if (!result) {
            return res.status(404).json({
                message: "invalid hallticket number"
            });
        }

        return res.status(201).json(result)
    }catch(err:any){
        res.status(401).json(err.message)
    }
}
import {Request,Response,NextFunction} from "express";
import jwt from "jsonwebtoken"
interface payLoad{
id:number,
email:string,
role:string
}
export const authmiddleware = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const auth = req.headers.authorization;
        if (!auth || !auth.startsWith("Bearer")){
           return res.status(401).json({message:"token not found"})
        }
        const token = auth.split(" ")[1];
        if (!token) {
        return res.status(401).json({ message: "token missing" });
        }

        const secret = process.env.JWT_SECRET;

        if (!secret) {
        return res.status(500).json({ message: "JWT_SECRET not defined" });
        }

        const decoded = jwt.verify(token, secret) as payLoad;
        if(decoded.role !=="admin"){
            return res.status(401).json("invalid user")
        }
        (req as any).admin = decoded;
        next();
    }catch(error){
        res.status(401).json("invalid token");
    }
    
}
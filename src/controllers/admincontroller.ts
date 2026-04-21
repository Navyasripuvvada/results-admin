import {Request,Response} from "express";
import { adminloginservices,adminRegisterService,createResultServices,getAllResultServices,getByIDResultServices,updateResultServices,deleteResultServices } from "../services/adminservices";
export const adminRegisterController = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  const result = await adminRegisterService({ username, email, password });

  if (!result.success) {
    return res.status(400).json(result);
  }

  return res.status(201).json(result);
};
export  const adminLoginController  = async(req:Request,res:Response)=>{
    try{
        const{email,password} = req.body;
        const result = await adminloginservices({email,password});
        if(!result){
          return  res.status(401).json(result)
        }
        return res.status(200).json(result)
    }catch(err:any){
        res.status(401).json(err.message)
    }
}
export const createResultcontroller =  async(req:Request,res:Response)=>{
    try{
        const result =  await createResultServices(req.body);
        return res.status(200).json(result)
    }catch(err:any){
        return res.status(401).json(err.message)
    }
}
export const getAllResultcontroller =  async(req:Request,res:Response)=>{
    try{
        const result =  await getAllResultServices();
        return res.status(200).json(result)
    }catch(err:any){
        return res.status(401).json(err.message)
    }
}
export const getByIdResultcontroller =  async(req:Request,res:Response)=>{
    try{
        const result =  await getByIDResultServices(req.params.id as string);
        if(!result){
            return res.status(401).json(result)
        }
        return res.status(200).json(result)
    }catch(err:any){
         return res.status(401).json(err.message)
    }
}
export const updateResultcontroller =  async(req:Request,res:Response)=>{
    try{
        const result =  await updateResultServices(req.params.id as string,req.body);
        return res.status(200).json(result)
    }catch(err:any){
       return res.status(401).json(err.message)
    }
}
export const deleteResultcontroller =  async(req:Request,res:Response)=>{
    try{
        const result =  await deleteResultServices(req.params.id as string);
        return res.status(200).json({meaage:"deleted successfully",result})
    }catch(err:any){
       return  res.status(401).json(err.message)
    }
}
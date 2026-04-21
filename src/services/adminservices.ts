import {pool} from "../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export interface loginDeatils{
    email:string,
    password:string
}
export interface loginResponse{
  id: number;
  username: string;
  email: string;
  password: string;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
}
export const adminRegisterService = async ({username,email,password,}: RegisterData) => {
  try {
    const existingAdmin = await pool.query<loginResponse>("SELECT * FROM admins WHERE email = $1",[email]);
    if (existingAdmin.rows.length > 0) {
      return {
        success: false,
        message: "Admin already exists with this email",
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query<loginResponse>( `INSERT INTO admins (username, email, password)  VALUES ($1, $2, $3)  RETURNING id, username, email, password`, [username, email, hashedPassword]);
    const admin = result.rows[0];
    if (!admin) {
      return {
        success: false,
        message: "Admin registration failed",
      };
    }
    return {
      success: true,
      message: "Admin registered successfully",
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
      },
    };
  } catch (error) {
    console.error("Register service error:", error);
    return {
      success: false,
      message: "Server error during registration",
    };
  }
};
export const adminloginservices = async({email,password}:loginDeatils)=>{
    try{
        const result = await pool.query<loginResponse>("SELECT * FROM admins WHERE email=$1",[email]);
        if (result.rows.length===0){
            return { 
             success: false,
             message: "Admin not found"
            }
        }
        const admin = result.rows[0];

            if (!admin) {
            return {
                success: false,
                message: "Admin not found",
            };
            }
        const isPassword = await bcrypt.compare(password,admin.password);
        if(!isPassword){
            return{
                success:false,
                message:"invalid password"
            }
        };
        const token =  jwt.sign({id:admin.id,email:admin.email,role:"admin",},process.env.JWT_SECRET as string,{expiresIn:"1d"});
           return {
            success: true,
            message: "Login successful",
            token,
            admin: {
                id: admin.id,
                username: admin.username,
                email: admin.email,
            },
        };
    }catch (error) {
        console.error("Login service error:", error);
        return {
        success: false,
        message: "Server error during login",
        };
    }
};
export interface resultsData {
  hallticket_number: string;
  student_name: string;
  course: string;
  branch: string;
  year: number;
  semester: number;
  python: number;
  react: number;
  nodejs: number;
}
const calculateResult = (python:number,react: number , nodejs: number)=>{
const pythonMarks = Number(python);
const reactMarks = Number(react);
const nodejsMarks = Number(nodejs);
let total_marks = pythonMarks+reactMarks+nodejsMarks;
const avg = total_marks/3;
let grade = "";
let result_status = "";
if(python<35||react<35||nodejs<35){
    result_status="Fail"
    grade="F"
}else{
     result_status = "PASS";
     if(avg>=90) grade="A+";
        else if (avg>= 75) grade = "A";
        else if (avg >= 60) grade = "B";
        else if (avg >= 50) grade = "C";
        else grade = "D";
    }

  return { total_marks, grade, result_status };
};

export const createResultServices =  async(data:resultsData)=>{
    try{
        const{ hallticket_number, student_name,course,branch,year,semester,python,react,nodejs} = data;
        const{total_marks,grade,result_status} = calculateResult(python,react,nodejs);
        const result = await pool.query("INSERT INTO results( hallticket_number, student_name,course,branch,year,semester,python,react,nodejs,total_marks,grade,result_status) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *",[ hallticket_number, student_name,course,branch,year,semester,python,react,nodejs,total_marks,grade,result_status]);
        return result.rows[0];
    }catch(err:any){
        throw new Error(err.message)
    }
}
export const getAllResultServices =  async()=>{
    try{
        const result =  await pool.query("SELECT * FROM results")
        return result.rows;
    }catch(err:any){
         throw new Error(err.message)
    }
}
export const getByIDResultServices = async(id:string)=>{
    try{
        const result =  await pool.query("SELECT * FROM results WHERE id=$1",[id]);
        return result.rows[0];
    }catch(err:any){
         throw new Error(err.message)
    }

}
export const updateResultServices =  async(id:string,data:resultsData)=>{
    try{
        const{ hallticket_number, student_name,course,branch,year,semester,python,react,nodejs} = data;
        const{total_marks,grade,result_status} = calculateResult(python,react,nodejs);
        const result = await pool.query("UPDATE results SET hallticket_number=$1, student_name=$2,course=$3,branch=$4,year=$5,semester=$6,python=$7,react=$8,nodejs=$9,total_marks=$10,grade=$11,result_status=$12  WHERE id=$13 RETURNING *",[ hallticket_number, student_name,course,branch,year,semester,python,react,nodejs,total_marks,grade,result_status,id]);
        return result.rows[0];
    }catch(err:any){
        throw new Error(err.message)
    }
}
export const deleteResultServices =  async(id:string)=>{
    try{
        const result =  await pool.query("DELETE  FROM results WHERE id=$1 RETURNING *",[id]);
        return result.rows[0];
    }catch(err:any){
        throw new Error(err.message)
    }
}
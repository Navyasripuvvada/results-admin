import {pool} from "../config/db";
export const userResults = async(hallticket_number:string)=>{
    try{
    const result = await pool.query("SELECT * FROM results WHERE hallticket_number=$1",[hallticket_number]);
    return result.rows[0];
    

    }catch(err:any){
        throw new Error(err.message)
    }
}
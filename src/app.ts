import express from "express";
import cors from "cors";
import {pool} from "./config/db";
import adminroutes from "./routes/adminroutes";
import userroutes from "./routes/userroutes";
const app =  express();
app.use(cors({origin:["https://results-admin-frontend.vercel.app","http://localhost:5173"],
   methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Backend is running");
});
app.use("/admin",adminroutes);
app.use("/user",userroutes)
export default app;

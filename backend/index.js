import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

//base route
app.use("/api/todos",todoRoutes)

app.use((err, req, res, next) =>{
    console.error(err.stack);
    res.status(500).json({
        message:err.message || "internal server Error"
    })
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Mongodb is connected");
    app.listen(process.env.PORT, ()=>{
        console.log(`Server is running on PORT: ${process.env.PORT}`);
    })
}).catch((err)=>{
    console.error("MongoDB connection failed due to: ",err.message);
    
})


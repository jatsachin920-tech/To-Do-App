import express from "express"
import userRoutes from "./routes/userRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"
import cors from "cors"
import "./config/db.js"
const port=process.env.PORT||8080;

const app=express();
app.use(cors());
app.use(express.json());


app.use("/",userRoutes)
app.use("/tasks",taskRoutes)


app.listen(port,()=>{
    console.log(`server is listening on port: ${port}`);
})
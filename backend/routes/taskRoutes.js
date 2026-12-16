import Task from "../models/task.js" 
import mongoose from "mongoose" 
import express from "express"            
const router=express.Router()    

router.get("/:id",async(req,res)=>{
    try {                        
       const userId=req.params.id

       if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
      }

       const tasks = await Task.find({ userId }).sort({ createdAt: -1 });
       res.json(tasks);

    } catch (error) {
       res.status(500).json({ message: "Failed to fetch tasks" });  
    }
})

router.post("/addTask",async(req,res)=>{
   try {
     const{title,userId}=req.body
     if (!title || !userId) {
      return res.status(400).json({ message: "title and userId are required" });
    }
     const newTask=await Task.create({title,userId})
     res.status(201).json({message:"Task created successfully! ✅"});
   } catch (error) {
     console.log(error)
    res.status(500).json({ message: "Failed to create task" });
   } 
})

router.delete("/deleteTask/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const deletedOne = await Task.findByIdAndDelete(id);

    if (!deletedOne) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ message: "Task deleted" });
  } catch (error) {
    console.error("Error deleting task:", error);
    return res.status(500).json({ message: "Failed to delete task" });
  }
});


export default router
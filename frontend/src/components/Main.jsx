import { useState } from "react";
import ShowTasks from "./ShowTasks.jsx";      
import AddTaskForm from "./AddTaskForm.jsx";                  

export default function Main(){
  const [refreshCount, setRefreshCount] = useState(0);

  return (
  <div className="app-container">
      <AddTaskForm onTaskAdded={() => setRefreshCount((c) => c + 1)} />
      <ShowTasks refreshCount={refreshCount} />
    </div>
  );
}
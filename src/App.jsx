import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addTaskAction } from "./redux/reducers/todoReducer";
import TaskCard from "./components/TaskCard";

export const App = () => {
  const dispatch = useDispatch()
  const {handleSubmit, register, reset} = useForm()
  const task = useSelector(state=> state.task.task)

  function addTask(value) {
    const lastId = task.length > 0 ? task[task.length-1].id : 0
    const newTask = {
      id: lastId + 1,
      task: value.task
    }
    dispatch(addTaskAction(newTask))
    reset()
  }

  return (
    <div className="flex flex-col gap-5 items-center bg-[#5a116f] min-w-screen min-h-screen py-10">

      {/* title  */}
      <div className="w-[70%] bg-white text-black rounded-xl p-10 flex justify-center text-5xl font-bold">
        <h1>Todo List</h1>
      </div>

      {/* container  */}
      <div className="w-[70%] min-h-[60vh] bg-white text-black rounded-xl p-10">

        {/* input todo  */}
        <div className="flex gap-3">
          <input 
          {...register("task")}
          type="text" 
          placeholder="Create your task here" 
          id="addtask" 
          className="w-full border border-[#bdb7b7] px-5 py-2 rounded-xl" />
          {/* add button  */}
          <button onClick={handleSubmit(addTask)} className="bg-[#5a116f] px-4 py-2 text-white rounded-xl cursor-pointer">add</button>
        </div>

        {/* task card  */}
        <TaskCard task={task} /> 

      </div>
    </div>
  )
}

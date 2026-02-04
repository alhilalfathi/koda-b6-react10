import { useRef } from "react"
import { RiDeleteBin2Line } from "react-icons/ri"
import { FaRegEdit } from "react-icons/fa"
import { useDispatch } from "react-redux"
import { removeTaskAction } from "../redux/reducers/todoReducer"

const TaskCard = ({ task = [] }) => {
  const dispatch = useDispatch()
  const labelRefs = useRef({})

  function handleCheck(id, e) {
    const label = labelRefs.current[id]
    if (!label) return

    if (e.target.checked) {
      label.classList.add("line-through", "text-green-400")
    } else {
      label.classList.remove("line-through", "text-green-400")
    }
  }

  function handleDelete(id) {
    dispatch(removeTaskAction(id))
  }

  return (
    <>
      {task.map((data) => (
        <div key={data.id} className="flex mt-3 px-5 py-2 border border-[#bdb7b7] border-x-white justify-between items-center">
          <div className="flex gap-3">
            <input type="checkbox" onChange={(e) => handleCheck(data.id, e)} className="cursor-pointer"/>
            <label ref={(el) => (labelRefs.current[data.id] = el)} className="cursor-pointer">
              {data.task}
            </label>
          </div>

          <div className="flex gap-4">
            <div className="bg-[#8b8e8f] rounded-full p-2 cursor-pointer">
              <FaRegEdit />
            </div>

            <div onClick={() => handleDelete(data.id)} className="bg-[#8b8e8f] rounded-full p-2 cursor-pointer">
              <RiDeleteBin2Line />
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export default TaskCard
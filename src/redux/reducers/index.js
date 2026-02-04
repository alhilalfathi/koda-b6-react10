import { combineReducers } from "@reduxjs/toolkit";
import todoReducer from "./todoReducer"

const reducer = combineReducers({
    task: todoReducer
})

export default reducer
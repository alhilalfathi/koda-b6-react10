import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    task: []
}

const todoReducer = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTaskAction: (state, action) => {
            state.task.push(action.payload)
        },
        editTaskAction: (state, action) => {
        const { index, value } = action.payload;
        state.data[index] = value;
        },
        removeTaskAction: (state, action) => {
            state.task = state.task.filter(item => item.id !== action.payload)
        }
    }
})

export const {addTaskAction, editTaskAction, removeTaskAction} = todoReducer.actions
export default todoReducer.reducer
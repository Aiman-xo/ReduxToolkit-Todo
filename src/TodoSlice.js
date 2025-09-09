import { createSlice } from '@reduxjs/toolkit';
const TodoSlice = createSlice({
    name: 'todo',
    initialState: { lists: [], error: '' },
    reducers: {
        getLists: (state, action) => {
            // state.id = Date.now()
            state.error = ''

            if (action.payload.trim() !== '') {
                state.lists.push({ id: Date.now(), text: action.payload })
            }
            else {
                state.error = 'No space allowed!'
            }


        },

        deleteLists: (state, action) => {
            state.lists = state.lists.filter((val) => {
                return val.id !== action.payload
            })
        },

        editLists: (state, action) => {
            const { id, text } = action.payload;

            state.error = '';

            const editTodo = state.lists.find((val) => val.id === id)
            if (editTodo) {
                editTodo.text = text
            }
            else {
                state.error = 'cannot set edit'
            }
        }
    }
})

export const { getLists, deleteLists, editLists } = TodoSlice.actions

export default TodoSlice.reducer
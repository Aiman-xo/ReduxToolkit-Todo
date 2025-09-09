import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getLists, deleteLists, editLists } from './TodoSlice'

function Ui() {
    const dispatch = useDispatch();
    let [input, setInput] = useState('');
    let [editID, setEditID] = useState('');

    const { lists, error } = useSelector((store) => store.todo);

    function Edit(todo) {
        setInput(todo.text);
        setEditID(todo.id)
    }
    function AddTodo() {
        dispatch(getLists(input))
        setInput('')
    }
    function SaveEdit() {
        dispatch(editLists({ id: editID, text: input }))
        setEditID(null);
        setInput('')
    }
    // const id = useSelector((store) => store.todo.id);
    // console.log(Array.isArray(lists));
    return (
        <div>
            <input value={input} type="text" onChange={(e) => setInput(e.target.value)} className='bg-gray-200 px-3 py-1 rounded me-3' placeholder='Enter the Task' />
            {
                editID ? (<button onClick={() => SaveEdit()} className='bg-blue-200 px-3 py-1 rounded cursor-pointer hover:bg-blue-300'>Save</button>) :
                    (<button onClick={() => AddTodo()} className='bg-blue-200 px-3 py-1 rounded cursor-pointer hover:bg-blue-300'>Add</button>)
            }


            {
                lists.map((val) => {
                    return <div className='mb-8 mt-8' key={val.id}>
                        <h4  >{val.text}
                            <button className='bg-yellow-400 px-3 py-1 rounded cursor-pointer hover:bg-yellow-600 ms-10' onClick={() => Edit(val)}>Edit</button>
                            <button className='ms-3 bg-red-400 hover:bg-red-500 px-3 py-1 rounded cursor-pointer' onClick={() => dispatch(deleteLists(val.id))}>Delete</button>
                        </h4>

                    </div>
                })
            }
            <p>{error}</p>
        </div>
    )
}

export default Ui
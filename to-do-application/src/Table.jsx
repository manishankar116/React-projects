import React from 'react';
import { db } from './Firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import {MdDelete} from 'react-icons/md';
import { TailSpin } from 'react-loader-spinner';


const Table = () => {

    const [todo, setTodo] = React.useState('');
    const myCollection  = collection(db, 'todos');
    const [items, setItems] = React.useState([]);
    const [loading, setLoading] = React.useState(false);


    const handleSubmit = async (e) => {
        e.preventDefault();
        
        await addDoc(myCollection, {todo});
        console.log(todo)


    }

    React.useEffect(() => {
        getDocs(myCollection)
        .then((response) => {
            const data = response.docs.map((doc) => ({ id: doc.id, ...doc.data()} ));
            setItems(data);
            setLoading(true);
           
        })
    }, [myCollection]);


    const deleteTodo = async(id) => {
        const documentRef = doc(db, "todos", id);
        await deleteDoc(documentRef)
       
    }


  return (
        <div className=' h-[100vh] bg-gradient-to-r from-sky-400 to-blue-500 flex items-center justify-center'>
            <div className=' flex justify-center flex-col items-center bg-[#385170] p-7 rounded-lg'> 
                
                <h1 className=' text-white'>Todos</h1> <br />

                <div className=' flex'>
                    
                    <input type="text" placeholder='Enter Todo..' value={todo} onChange={e => setTodo(e.target.value)} className=' p-[5px] border border-slate-500 outline-none rounded-l-md w-64' />
                    
                    <button type="submit" onClick={handleSubmit} className=' p-[5px] w-24 bg-[#2772db] hover:bg-blue-700 hover:duration-150 text-white'>Add</button>
                </div>
                {
                    items.map(item => (
                        <div key={item.id} todo={todo} id={item.id} className=' flex mt-3 text-white p-1'>
                            {
                                !loading && <div><TailSpin /></div>
                                
                            }
                            <p className=' flex  items-center w-48'>{item.todo} </p>
                            <button className=' text-lg border-none outline-none ' onClick={() => deleteTodo(item.id)}> <MdDelete  className=' text-lg'/> </button>
                        </div>
                    )) 
                }

            </div>
        </div>
  )
}

export default Table
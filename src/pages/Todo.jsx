import { useState,useEffect } from 'react'
import React from 'react'
import {Plus,Check,X,Edit,Save} from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { useNavigate } from 'react-router-dom'

const Todo = () => {
    const [list, setList] = useState([]);
    const [task, setTask] = useState("");
    const addTodo = () => {
        if(task.trim()){
            setList([...list, {
                id:Date.now(),
                text:task.trim(),
                completed:false,
            }])
            setTask("");
        }
    }
    // foncton pour supprimer une tache
    const deleteTask = (id) => {
        setList(list.filter(task => task.id !== id))
    }
    // case a cocher
    const toggleTask = (id) => {
        setList(list.map(task => 
            task.id === id ? {...task, completed: !task.completed} : task
        ))
    }
    const navigate = useNavigate()
    useEffect (()=>{
        console.log("changement des donnees");
        const savedTodos = localStorage.getItem('Todos');
        const defaultTodos =[
        {id:0, text:"manger", completed:true},
        {id:1, text:"apprendre react", completed:false},
        {id:2, text:"creer une todo list", completed:false}
    ]
        if(savedTodos){
            try{
                const ParsedTodos = JSON.parse(localStorage.getItem('Todos'));
                setList(ParsedTodos);
                console.log("donnees chargee avec sucess" , ParsedTodos);
            }
            catch(error){
                console.error("erreur lors du chargement :", error);
                setList(defaultTodos);
            }
        }
        else{
            setList(defaultTodos);
        }
    },[]);
    useEffect (()=>{
        if(list.length >0 ){
            console.log("sauvegarde des donnees", list);
            localStorage.setItem('Todos',JSON.stringify(list));
            console.log("donnees enregistrer avec sucess");
        }
    },[list])
    return(
        <div> 
            <Header></Header>
         <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-white font-sans">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
             <div className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-t-xl px-6 py-4">
             <h1 className="text-4xl font-bold text-blue-800 mb-2">Ma TodoList</h1>
             <p className="text-sm opacity-80">{list.filter(t => t.completed).length} sur {list.length} terminer</p>
             <form onSubmit={addTodo} className="p-4">
                <div className="flex items-center border rounded-lg overflow-hidden bg-white">
                <input type="text" value={task} onChange={(e) => setTask(e.target.value)} placeholder="Ajouter une tache"
                 className='flex-grow px-4 py-2 focus:outline-none text-black'/>
                <button onClick={addTodo} className="bg-blue-800 text-white px-4 py-2 hover:bg-blue-700">
                    <Plus size={25}></Plus></button>
                </div>
             </form>
             </div>
             <div className="divise-y">
                  {/* Liste des taches */}
                 {list.length == 0?(
                     <div className="p-4 text-center text-gray-500">
                         <p>Votre texte</p>
                         <p>Ajouter une tache</p>
                     </div>
                 ):(
                     <div>
                         {list.map(task => (
                         <div key={task.id} className="flex justify-between items-center bg-white shadow-sm px-4 py-2 rounded-md">
                             {/* case a cocher  */}
                             <div
                             onClick={() => toggleTask(task.id)}
                             className={`w-5 h-5 mr-3 border-2 rounded-full flex items-center justify-center cursor-pointer 
                                ${task.completed ? 'bg-green-500 border-green-500': 'border-gray-400'}`}
                              >
                               {/* {task.completed && (
                                <svg className='w-3 h-3 yext-white'fill="none" stroke='currentColor' strokeWidth="2" 
                                viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' d='M5 1314 4L19 7'></path>
                                </svg>
                               )} */}
                             </div>
                             <p onClick={() =>navigate('/detail/${task.id}')} className='cursor-pointer'>{task.text}</p>
                             <Edit size={18} className='text-blue-500 cursor-pointer' onClick={() => startEdit(task)}></Edit>
                             <X size={18} className='text-red-500 cursor-pointer hover:text-red-700' 
                             onClick={() => deleteTask(task.id)}></X>
                             
                             </div>
                             ))}
                             <div className="flex items-center gap-2 cursor-pointer"
                                 onClick={() =>toggleComplete(task.id)}>
                                    <span
                                      className={`${task.completed ? 'line-through text-gray-500' : ''}`}
                                    >
                                       {task.text}
                                    </span>
                             </div>
                     </div>
                 )}
             </div>
             <div className="flex justify-between text-sm text-gray-600 px-4 py-3 border-t">
                <span>
                    {list.filter (t => !t.completed).length} restantes
                </span>
                <span>
                    {list.filter(t => t.completed).length} terminees
                </span>

             </div>
             </div>
        </div>
                     <Footer titre="Tableau" prop="red"></Footer>

        </div>
    )
}
export default Todo
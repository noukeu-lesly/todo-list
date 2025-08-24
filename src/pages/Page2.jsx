import { useState,useEffect } from "react";
import Header from '../components/Header'

function Page2(){
    const [list,setList] = useState([])
    // const [task, setTask] = useState("");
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
    return(
        <>
        
        <Header></Header>

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-white font-sans">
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
                            //  onClick={() => toggleTask(task.id)}
                             className={`w-5 h-5 mr-3 border-2 rounded-full flex items-center justify-center cursor-pointer ${task.completed ? 'bg-green-500 border-green-500': 'border-gray-400'}`}
                              >
                               
                             </div>
                              <span
                                      className={`${task.completed ? 'line-through text-gray-500' : ''}`}
                                    >
                                       {task.text} {task.id}
                                    </span>
                            </div>
                             ))}
                              {/* <div className="flex items-center gap-2 cursor-pointer"
                                 onClick={() =>toggleComplete(task.id)}>
                                    <span
                                      className={`${task.completed ? 'line-through text-gray-500' : ''}`}
                                    >
                                       {task.text}
                                    </span>
                             </div>  */}
                     </div>
                 )}
             </div>
        </>
    )
}
export default Page2
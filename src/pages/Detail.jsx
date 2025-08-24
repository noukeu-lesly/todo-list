import { useEffect, useState } from "react"
import { useNavigate , useParams } from "react-router-dom"
function Detail(){
    const{id} = useParams();
    const[Todos,setTodos] = useState();
    const navigate = useNavigate();
    useEffect(() =>{
        const data = localStorage.getItem('Todos');
        if(data){
            try{
                const parsedData = JSON.parse(data);
                const tmp= parsedData.find(t=>t.id === parseInt(id));
                if(tmp){
                    setTodos(tmp);
                }
                else{
                    navigate('/');
                }
            }
            catch (error){
                console.error("erreur lors du champ",error);
            }
        }
        else{
            navigate('/');
        }
    },[])
    return(
        <>
         page3
        </>
    )
}
export default Detail
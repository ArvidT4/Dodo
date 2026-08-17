import {ReactNode, createContext, useContext, useState, useEffect} from "react"
import {supabase} from "../../utils/supabase";
import {ITodo} from "../../interfaces";
import AuthProvider, {useAuth} from "./AuthProvider";

interface ITodoContext{
    todos:ITodo[]
    getTodos:()=>Promise<void>
    insertTodo:(todo:ITodo)=>Promise<void>
    updateTodo:(id:number)=>Promise<void>
}

const MyContext = createContext<ITodoContext|undefined>(undefined)

const MyTodoContextProvider= ({children}:{children:React.ReactNode})=>{

    const [todos, setTodos] = useState<ITodo[]>([]);
    const {user}=useAuth();


    const getTodos = async () => {
        try {
            const { data: todos, error } = await supabase.from('todos').select();

            if (error) {
                console.error('Error fetching todos:', error.message);
                return;
            }

            if (todos && todos.length > 0) {
                setTodos(todos);
            }
        } catch (error) {
            console.error('Error fetching todos:', error.message);
        }
    };
    const insertTodo=async(todo:ITodo)=>{
        try{
            const {data:newTodo,error}=await supabase.from('todos').insert({
                name:todo.name,
                user_id:user.id,
                completed:false,
                restart_time:todo.restartTime,
                deadline:todo.deadline,
            }).select();
            if (error) {
                console.error('Error fetching todos:', error.message);
                return;
            }
            console.log(newTodo);
            if (newTodo && newTodo.length > 0) {
                setTodos((prevTodos)=>[...prevTodos,newTodo[0]]);
            }
        }
        catch(error){
            console.error('Error fetching todos:', error.message);
        }
    }
    const updateTodo=async(id:number)=>{
        try{
            const {data:newTodo,error}=await supabase.from('todos').update({completed:true}).eq('id',id).select();
            if (error) {
                console.error('Error fetching todos:', error.message);
                return;
            }
            console.log(newTodo);
            if (newTodo && newTodo.length > 0) {
                setTodos((prevTodos) =>
                    prevTodos.map((todo) =>
                        todo.id === id ? newTodo[0] : todo
                    )
                );            }
        }
        catch(error){
            console.error('Error fetching todos:', error.message);
        }
    }
    return (
        <MyContext.Provider value={{todos,getTodos,insertTodo,updateTodo}}>
            {children}
        </MyContext.Provider>
    )
}

const useMyTodoContext=()=> {
    const context = useContext(MyContext);
    if (!context) {
        throw new Error("useMyContext must be used within a provider");
    }
    return context;
};
export{MyTodoContextProvider, useMyTodoContext}
export default MyTodoContextProvider;
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import {ITodo} from "../../../interfaces";
import {useMyTodoContext} from "../../context/TodoContext";
interface props{
    todo:ITodo
}
const Todo=({todo})=>{
    const {updateTodo}=useMyTodoContext();
    const completeTodo=async ()=>{
        updateTodo(todo.id)
    }
    return(
        <View className={"flex flex-row justify-between bg-white p-6 shadow-sm m-2 rounded-xl"}>
            <Text className={" text-center  justify-center self-center"}>{todo.name}</Text>
            <TouchableOpacity onPress={completeTodo} className={"bg-pink-600 p-3 rounded-xl"}>
                <Text className={"text-white"}>Complete</Text>
            </TouchableOpacity>
        </View>
    )
}
export default Todo


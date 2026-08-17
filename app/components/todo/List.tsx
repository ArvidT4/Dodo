import {Button, FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import Todo from "./Todo";
import React, {useEffect} from "react";
import {supabase} from "../../../utils/supabase";
import todo from "./Todo";
import {useMyTodoContext} from "../../context/TodoContext";
import AddTodo from "./AddTodo";
import {Link} from "expo-router";
import {useAuth} from "../../context/AuthProvider";

const List=()=>{
    const {signOut}=useAuth();
    const {getTodos,todos}=useMyTodoContext();
    useEffect(() => {
        getTodos();
    }, []);
    return(
        <View className={"bg-[#FDFBF7] rounded-t-3xl shadow-md min-h-full"}>
            <View className={"flex flex-row justify-between p-4"}>
                <View className={"flex flex-col"}>
                    <Text className={"text-3xl text-pink-600 font-playfair-bold"}>My todolist</Text>
                    <Text>Make your dodo happy!</Text>
                </View>

                <Link className={"bg-pink-600 p-4 w-32 text-center text-white font-bold text-lg shadow-sm rounded-2xl"} href={"/(tabs)/AddTodoPage"}>+ Add todo</Link>
            </View>

            <FlatList
                data={todos.filter((item) => !item.completed)}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <Todo todo={item}/>}
            />
        </View>
    )
}
export default List

const styles = StyleSheet.create({})
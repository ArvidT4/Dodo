import {Switch, Text, TextInput, View, TouchableWithoutFeedback, Keyboard, Alert} from 'react-native'
import React, {useEffect, useState} from "react";
import {TouchableOpacity} from "react-native";
import {useMyTodoContext} from "../../context/TodoContext";
import {ITodo} from "../../../interfaces"
import {Calendar} from "react-native-calendars/src";
import {getMoment} from "react-native-calendars/src/momentResolver";
import moment from 'moment';
import {useRouter} from "expo-router";
import RestartComp from "./RestartComp";

const AddTodo=()=>{
    const [name,setName]= useState("");
    const {insertTodo}=useMyTodoContext();
    const [restartTime,setRestartTime]=useState(0);
    const [deadline,setDeadline]=useState(0);
    const [selected, setSelected] = useState('');
    const router = useRouter();

    const addTodo=()=>{
        const todo:ITodo={
            id:"",
            name:name,
            completed:false,
            restartTime:restartTime,
            deadline:deadline,
        }
        if(name.length<3||deadline<1){
            Alert.alert("Insufficent information")
        }
        else{
            insertTodo(todo);
            router.replace("/(tabs)/Home")
        }
    }
    useEffect(() => {
        console.log(name)
    }, [name]);
    return(
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View className={"p-4 bg-[#FDFBF7] h-full"}>
                <View>
                    <View className={"m-2"}>
                        <Text className={""}>Todo</Text>
                        <TextInput
                            maxLength={30}
                            onChangeText={setName}
                            value={name}
                            placeholder={"Wash the dishes"}
                            className={"bg-white drop-shadow-lg p-4 rounded-2xl "}
                        />
                    </View>
                    <View className={"m-2"}>
                        <Calendar
                            onDayPress={day => {
                                //console.log(day.timestamp)
                                setDeadline(day.timestamp);
                                setSelected(day.dateString);
                            }}
                            markedDates={{
                                [selected]: {selected: true, selectedColor: 'pink'}
                            }}
                            minDate={moment().format('YYYY-MM-DD')}
                        />
                    </View>

                    <RestartComp setRestartTime={setRestartTime}/>



                    <TouchableOpacity onPress={addTodo} className={"bg-pink-600 p-4 m-2 drop-shadow-xl rounded-2xl "}>
                        <Text className={"text-white text-center font-bold"}>Add todo</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableWithoutFeedback>
    )
}
export default AddTodo
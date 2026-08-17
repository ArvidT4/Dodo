import {StyleSheet,Text,View,TouchableOpacity,Animated} from 'react-native'
import React, {useEffect, useReducer, useRef, useState} from "react";
import {classReducer,INITIAL_STATE} from "../../../reducers/classReducer";

interface Props{
    setRestartTime: any;
}
type RestartOption = "none" | "daily" | "seven" | "thirty" | "";
const RestartComp=({setRestartTime}:Props)=>{
    const [state,dispatch]=useReducer(classReducer,INITIAL_STATE);
    const [selected,setSelected]=useState<RestartOption>("");
    const prevStateRef=useRef<string>("");
    const clicked=(repeat:RestartOption)=>{
        if(selected==repeat){
            dispatch({type:"unSelect"} as any)
            setRestartTime("");
            setSelected("");
            prevStateRef.current="";
        } else setSelected(repeat)

    }
    useEffect(() => {
        if(selected!==""){
            dispatch({type:selected} as any)
            setRestartTime(selected)
            prevStateRef.current=selected;
        }
    }, [selected]);

    return(
        <View className={"flex flex-col p-4 mb-8"}>
            <Text className={"pl-4 p-1"}>Repeat</Text>
            <View className={"flex flex-row self-center"}>
                <TouchableOpacity onPress={()=>clicked("none")} className={state.none}>
                    <Text className={state.noneText}>
                        None
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>clicked("daily")} className={state.daily}>
                    <Text className={state.dailyText}>
                        Daily
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>clicked("seven")} className={state.seven}>
                    <Text className={state.sevenText}>
                        Seven
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>clicked("thirty")} className={state.thirty}>
                    <Text className={state.thirtyText}>
                        Thirty
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
export default RestartComp

const styles = StyleSheet.create({})
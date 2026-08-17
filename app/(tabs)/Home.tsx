import {Button, ImageBackground, StyleSheet, Text, View} from 'react-native'
import {useAuth} from "../context/AuthProvider";
import {useEffect, useState} from "react";
import Dodo from "../components/todo/Dodo";
import List from "../components/todo/List";
import { ProgressBar, MD3Colors } from 'react-native-paper';
import {useMyPetContext} from "../context/PetContext";
import {ActivityIndicator} from "react-native";

const Home=()=>{
    const field:string = require("../../assets/field2.avif");
    const {pet,getPet}=useMyPetContext()
    const [status,setStatus]=useState<string>("green")
    useEffect(() => {
        getPet()

    }, []);
    useEffect(() => {
        if(pet.emotional_score>0&&pet.emotional_score<20)setStatus("red")
        else if(pet.emotional_score>20&&pet.emotional_score<50)setStatus("orange")
        else if(pet.emotional_score>50&&pet.emotional_score<70)setStatus("yellow")
        else if(pet.emotional_score>70&&pet.emotional_score<=100)setStatus("green")

    }, [pet.emotional_score]);
    if(pet==null){
        return(
            <View className={"flex-1 justify-center align-middle"}>
                <ActivityIndicator size={"large"} color={"blue"}/>
            </View>
        )
    }
    return(
        <View className={"bg-white"}>
            <ImageBackground source={field} className="pb-6">
                <ProgressBar progress={pet.emotional_score/100} theme={{ colors: { primary: status } }}/>
                <Dodo/>
            </ImageBackground>
            <View className={"-mt-6"}>
                <List/>
            </View>
        </View>
    )
}
export default Home


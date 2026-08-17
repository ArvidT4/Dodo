import { View, Text, TouchableOpacity } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import {useRouter} from "expo-router";
import {JSX} from "react";
import {useAuth} from "../context/AuthProvider";
interface props{
    title:string;
}
const Header=({title}:props)=>{
    const router=useRouter();
    const {signOut}=useAuth();
    const back=()=>{
        router.replace("/(tabs)/Home")
    }
    const element:JSX.Element = title === "New Todo" ? (
        <TouchableOpacity onPress={back} className="w-32 h-12 items-center bg-white rounded-full mr-3 shadow-sm flex flex-row justify-between">
            <View className="m-3">
                <FontAwesome name="arrow-left" size={20} color="#8E8E93" />
            </View>
            <View className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm">
                <Text className="text-2xl">🦤</Text>
            </View>
        </TouchableOpacity>
    ) : (
        <View className="mr-3 w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm">
            <Text className="text-2xl">🦤</Text>
        </View>
    );
    return (
        <View className="flex-row items-center justify-between px-5 pt-14 pb-4 bg-[#F6F1EA] shadow-sm">
            <View className="flex-row items-center">

                {element}
                <View>
                    <Text className="text-2xl font-playfair-bold text-pink-600">{title}</Text>
                </View>

            </View>
            <TouchableOpacity onPress={signOut} className="w-10 h-10 items-center justify-center bg-white rounded-full shadow-sm">
                <FontAwesome name="cog" size={20} color="#8E8E93" />
            </TouchableOpacity>

        </View>
    );
}
export default Header

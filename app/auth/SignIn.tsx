import {
    Alert,
    Button,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from 'react-native'
import {useState} from "react";
import {useAuth} from "../context/AuthProvider";
import {Link, useRouter} from "expo-router";

const SignIn=()=>{
    const [email,setEmail]=useState("arvud@arvid");
    const [password,setPassword]=useState("123456");
    const router=useRouter();

    const {signIn}=useAuth();
    const handleLogin=async()=>{
        if(!email||!password){
            Alert.alert("Please fill in the details");
        }
        try{
            await signIn(email,password)
            router.replace("/(tabs)/Home")
        }
        catch(error){
            alert(error.message);
        }
        console.log(email + password)
    }
    return(
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View  className={"flex-1"}>
                <Text className={"text-blue-600 text-center mt-52 font-bold mb-3"}>Welcome back!</Text>
                <TextInput maxLength={40} onChangeText={setEmail} value={email} className={"bg-white drop-shadow-lg p-4 rounded-2xl m-2 "} placeholder={"Email"}/>
                <TextInput maxLength={40} onChangeText={setPassword} value={email} secureTextEntry className={"bg-white drop-shadow-lg p-4 rounded-2xl m-2 "} placeholder={"Password"}/>

                <TouchableOpacity onPress={handleLogin} className={"bg-blue-600 p-4 m-2 drop-shadow-xl rounded-2xl "}>
                    <Text className={"text-white text-center"}>Sign in</Text>
                </TouchableOpacity>
                <Text className={"mt-20 text-center"}>Already have an account? <Link className={"text-blue-600 font-bold"} href={"/auth/SignUp"}>Sign Up</Link> </Text>

            </View>
        </TouchableWithoutFeedback>
    )
}
export default SignIn


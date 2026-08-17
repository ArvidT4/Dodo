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
import {useMyPetContext} from "../context/PetContext";

const SignUp=()=>{
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [confPassword,setConfPassword]=useState("");
    const router=useRouter();
    const {insertPet}=useMyPetContext();
    const {signUp}=useAuth();
    const handleRegister=async()=>{

        if(!name||!email||!password||!confPassword){
            Alert.alert("Please fill in the details");
        }
        if(password!==confPassword){
            Alert.alert("Password do not match");
        }
        try{
            await signUp(email,password);
            //router.replace("/(tabs)/Home")
            Alert.alert("Account created");
        }
        catch(error){
            alert(error.message);
        }
    }
    return(
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View  className={"flex-1"}>
                <Text className={"text-blue-600 text-center mt-52 font-bold mb-3"}>Create an account</Text>
                <TextInput maxLength={30} onChangeText={setName} className={"bg-white drop-shadow-lg p-4 rounded-2xl m-2 "} placeholder={"name"}/>
                <TextInput maxLength={40} onChangeText={setEmail} className={"bg-white drop-shadow-lg p-4 rounded-2xl m-2 "} placeholder={"Email"}/>
                <TextInput maxLength={40} onChangeText={setPassword} secureTextEntry className={"bg-white drop-shadow-lg p-4 rounded-2xl m-2 "} placeholder={"Password"}/>
                <TextInput maxLength={40} onChangeText={setConfPassword} secureTextEntry className={"bg-white drop-shadow-lg p-4 rounded-2xl m-2 "} placeholder={"Confirm password"}/>

                <TouchableOpacity onPress={handleRegister} className={"bg-blue-600 p-4 m-2 drop-shadow-xl rounded-2xl"}>
                    <Text className={"text-white text-center"}>Sign up</Text>
                </TouchableOpacity>

                <Text className={"mt-20 text-center"}>Already have an account? <Link className={"text-blue-600 font-bold"} href={"/auth/SignIn"}>Sign in</Link> </Text>
            </View>
        </TouchableWithoutFeedback>
    )
}
export default SignUp


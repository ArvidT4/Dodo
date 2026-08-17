import {SplashScreen, Stack, useRouter} from "expo-router";
import "./global.css"
import {AuthProvider, useAuth} from "./context/AuthProvider";
import {useEffect} from "react";
import {ActivityIndicator, View} from "react-native";
import {MyTodoContextProvider} from "./context/TodoContext";
import {
    useFonts,
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
    PlayfairDisplay_400Regular_Italic,
    PlayfairDisplay_700Bold_Italic
} from '@expo-google-fonts/playfair-display';
import { DancingScript_400Regular } from '@expo-google-fonts/dancing-script';
import MyPetContextProvider from "./context/PetContext";
SplashScreen.preventAutoHideAsync();

function RootNavigation() {
    const{loading,session,user}=useAuth();
    const router=useRouter();
    const [fontsLoaded, fontError] = useFonts({
        PlayfairRegular: PlayfairDisplay_400Regular,
        PlayfairBold: PlayfairDisplay_700Bold,
        PlayfairItalic: PlayfairDisplay_400Regular_Italic,
        MyScriptFont: DancingScript_400Regular,
        PlayfairBoldItalic: PlayfairDisplay_700Bold, // Registrera den

    });
    useEffect(() => {
        if(loading)return;
        if(session){
            router.replace("/(tabs)/Home")
        }else{
            router.replace("/auth/SignIn")
        }
    }, [user,session,loading]);
    useEffect(() => {
        if (fontsLoaded || fontError) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError]);

    // 5. Blockera renderingen tills typsnitten är färdigladdade
    if (!fontsLoaded && !fontError) {
        return null;
    }
    if(loading){
        return(
            <View className={"flex-1 justify-center align-middle"}>
                <ActivityIndicator size={"large"} color={"blue"}/>
            </View>
        )
    }
    return <Stack
        screenOptions={{
            headerShown:false
        }}
    />;

}
export default function RootLayout() {
    return(
            <AuthProvider>
                <MyPetContextProvider>
                    <MyTodoContextProvider>
                        <RootNavigation/>
                    </MyTodoContextProvider>
                </MyPetContextProvider>
            </AuthProvider>
        )
}

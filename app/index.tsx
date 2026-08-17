import {FlatList, SafeAreaView, Text, View} from "react-native";
import {Link} from "expo-router";
import {SafeAreaProvider} from "react-native-safe-area-context";

export default function Index() {
    console.log("testing")
    return (
        <SafeAreaProvider>
            <View>
                <Link className={"text-2xl"} href={"/Todos"}>TEST</Link>
            </View>
        </SafeAreaProvider>

    );
}

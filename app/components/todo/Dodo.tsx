import {Image, ImageBackground, StyleSheet, Text, View} from 'react-native'
import {useState} from "react";

const Dodo=()=>{
    const happy:string = require("../../../assets/happy_dodo.png");
    const sad:string = require("../../../assets/sad_dodo.png");
    const [image,setImage]=useState(happy)
    return(
        <View>
            <Image className={"h-80 w-80 self-center mt-14"} source={image}/>
        </View>
    )
}
export default Dodo

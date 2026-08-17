import React, { useState, useEffect } from 'react';
import {View, Text, FlatList, Button, TouchableWithoutFeedback, TextInput, SafeAreaView,StyleSheet} from 'react-native';
import { supabase } from '../utils/supabase';
import {Link} from "expo-router";
import {SafeAreaProvider} from "react-native-safe-area-context";
import Todo from "./components/todo/Todo";
import List from "./components/todo/List";

export default function App() {
    const [todos, setTodos] = useState<ITodo[]>([]);

    return (
        <SafeAreaProvider>
            <View>
                <List todos={todos} setTodos={setTodos}/>

            </View>
        </SafeAreaProvider>


    );
};

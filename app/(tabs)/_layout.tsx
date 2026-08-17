import { Tabs } from 'expo-router';
import Header from "../components/Header";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false, // <-- Detta tar bort texten under ikonerna
            }}>
            <Tabs.Screen
                name="Home"

                options={{
                    header:()=><Header title={"Dodo"}/>,
                    tabBarStyle: { display: 'none' }
                }as any}

            />
            <Tabs.Screen
                name="AddTodoPage"
                options={{
                    header:()=><Header title={"New Todo"}/>,
                    tabBarStyle: { display: 'none' }
                }as any}
            />
        </Tabs>
    );
}
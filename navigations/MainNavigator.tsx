import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";

import WelcomeScreen from "../screens/WelcomeScreen";
import ListaLocal from "../screens/ListaLocal";
import ImcScreen from "../screens/ImcScreen";
import ListaExterna from "../screens/ListaExterna";
import TransformacionScreen from "../screens/TransformacionScreen";


const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MyStack (){
    return(
        <Stack.Navigator>
            <Stack.Screen name="Welcome" component={WelcomeScreen}/>
            <Stack.Screen name="Tab" component={MyTab}/>
        </Stack.Navigator>
    )
}

function MyTab (){
    return(
        <Tab.Navigator>
            <Tab.Screen name="Imc" component={ImcScreen}/>
            <Tab.Screen name="Transformacion" component={TransformacionScreen}/>
            <Tab.Screen name="Externa" component={ListaExterna}/>
            <Tab.Screen name="Local" component={ListaLocal}/>
        </Tab.Navigator>
    )
}

export default function MainNav(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}
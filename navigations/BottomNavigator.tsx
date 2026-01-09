import { BottomTabBar, createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { NavigationContainer } from "@react-navigation/native";

import WelcomeScreen from "../screens/WelcomeScreen";
import FormularioScreen from "../screens/TransformacionScreen";
import ImcScreen from "../screens/ImcScreen";
import TransformacionScreen from "../screens/TransformacionScreen";


const Tab  = createBottomTabNavigator();

function MyTabs(){
    return (
        <Tab.Navigator initialRouteName="IMC">
            <Tab.Screen name="Welcome" component={WelcomeScreen}/>
            <Tab.Screen name="Formulario" component={TransformacionScreen}/>
            <Tab.Screen name="IMC" component={ImcScreen}/>
        </Tab.Navigator>
    );
}

export default function BottomTab(){
    return(
    <NavigationContainer>
        <MyTabs/>
    </NavigationContainer>
    )
}

import { createStackNavigator } from "@react-navigation/stack";
import ListaLocal from "../screens/ListaLocal";
import { NavigationContainer } from "@react-navigation/native";
import ListaExterna from "../screens/ListaExterna";
import WelcomeScreen from "../screens/WelcomeScreen";


const Stack = createStackNavigator()

function MyStack(){
    return(
    <Stack.Navigator>
        <Stack.Screen name ="Welcome" 
        options={{headerShown: false}}
        component={WelcomeScreen}/>
        <Stack.Screen name ="Local" component={ListaLocal}/>
        <Stack.Screen name ="Externa" component={ListaExterna}/>
        </Stack.Navigator>    
        )
        
}

export default function StackNav(){
    return(
        <NavigationContainer>
            <MyStack/>  
        </NavigationContainer>
    )
}
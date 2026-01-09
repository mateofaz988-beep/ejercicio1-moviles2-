import { Alert, Button, ImageBackground, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
//APP DE CELSIUS A FARENHEIT CELSIUS * 1.8 +32

export default function TransformacionScreen() {

    const [celsius, setCelsius] = useState(0)
    const [far, setFar] = useState(0)
    const [resultado, setResultado] = useState(0)
    const [ver, setVer] = useState(true)

    function calcular() {
        const FAR = (celsius) * 1.8 + 32
        Alert.alert("CALCULANDO!!!!!!!!!!🐱‍🏍")
        setResultado(FAR)
    }

    function calcularFar(){
        const CEL = (far) - 32 / 1.8
        Alert.alert("CALCULANDO!!!!!!!!!!🐱‍🏍")
        setFar(CEL)
    }

    

    return (
        <View style={styles.container}>
            <Text>CALCULADORA DE CELSIUS A FARENHEIT</Text>

            <Switch value={ver} onChange={()=>setVer(!ver)} />
            {ver ?
                <View>
                    <TextInput
                        placeholder='Ingresa la temperatura en °C'
                        style={styles.input}
                        onChangeText={(texto) => setCelsius(+texto)}
                    />

                    <Button title='calcular'
                        color={"#360a0aff"}
                        onPress={() => calcular()} />
                    <Text style={styles.resultado}>
                        {resultado} °F
                    </Text>
                </View>

                :
                <View>
                    <TextInput
                        placeholder='Ingresa la temperatura en °F'
                        style={styles.input}
                        onChangeText={(texto) => setFar(+texto)}
                    />

                    <Button title='calcular'
                        color={"#45ec69ff"}
                        onPress={() => calcularFar()} />
                    <Text style={styles.resultado}>
                        {far} °C
                    </Text>
                </View>

            }
        </View>
    )
}

const styles = StyleSheet.create({
    input: {
        fontSize: 30,
        margin: 5,
        borderRadius: 20,
        paddingHorizontal: 30,
        borderWidth: 5,
        width: "80%",
        height: 90
    },
    container: {
        flex: 1,
        backgroundColor: "#7fbe5aff",
        justifyContent: 'center',
        alignItems: 'center'
    },
    resultado: {
        fontSize: 30,
        margin: 5,
        borderRadius: 20,
        paddingHorizontal: 30,
        height: 60
        
    }
})  
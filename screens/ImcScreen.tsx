import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function ImcScreen() {

    const [peso, setPeso] = useState(0)
    const [altura, setAltura] = useState(0)

    function calcular () {
        Alert.alert("CALCULANDO!!!!!!!!!!🐱‍🏍")    
        let IMC = (peso)/(altura * altura)

        if (IMC<=18) {
            Alert.alert("Riesgo🤦‍♂️","Peso insuficiente")
        }else if(IMC>=25){
            Alert.alert("Peligro🐱‍👓", "SOBREPESO")
        }else{
            Alert.alert("Felicidades🎂", "Estas en el peso adecuado")
        }
    }

  return (
    <View style={styles.container}>
      <Text>IMC</Text>
      <TextInput 
        placeholder='Ingresa peso en KG'
        style ={styles.input}
        onChangeText={ (texto)=>setPeso(+texto)}
        />
        <TextInput 
        placeholder='Ingresa altura'
        style ={styles.input}
        onChangeText={ (texto)=>setAltura(+texto)}
        />

        <Button title='calcular'
        color={"#360a0aff"}
        onPress={()=> calcular()}/>

    </View>
  )
}

const styles = StyleSheet.create({
    input: {
        fontSize: 30,
        margin: 5,
        borderRadius: 20,
        paddingHorizontal:30,
        borderWidth: 5,
        width: "80%",
        height: 60
    },
    container:{
        flex: 1, 
        backgroundColor: "#973e3eff",
        justifyContent: 'center',
        alignItems: 'center'
    }
})  
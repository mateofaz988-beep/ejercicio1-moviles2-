import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Tarjeta(props: any) {
    function mensaje(nombre: string, descripcion: string){
        Alert.alert(nombre, descripcion)
    }

    return (
        <TouchableOpacity style={styles.container} 
        onPress={()=> mensaje(props.datos.name, props.datos.description )}>
            <View>
                <Text style={styles.tit}>{props.datos.name}</Text>
                <Image
                    style={styles.img}
                    source={{ uri: props.datos.image }} />
            </View>
            <View style={styles.des}>
                <Text>{props.datos.description}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: "#076c9bff",
        height: 200,
        margin: 10,
        borderRadius:15

    },
    img: {
        height: 150,
        width: 150,
        resizeMode: 'contain',
    },
    des: {
        flex: 1,
        margin: 25,
        fontWeight: 'bold'
    },
    tit: { 
        color: '#ffffffff',
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: "center"
    }
})

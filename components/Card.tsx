import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Card(props: any) {


    function mensaje(name: string, occupation: string) {
        Alert.alert(name, occupation)
    }

    return (
        <TouchableOpacity style={styles.container}
            onPress={() => mensaje(props.info.name.first, props.info.occupation)}>
            <View>
                <Text style={styles.tit}>
                    {props.info.name.first} {props.info.name.middle} {props.info.name.last}
                </Text>
                <Image
                    style={styles.img}
                    source={{ uri: props.info.images.main }} />
            </View>
            <View style={styles.des}>
                <Text>{props.info.sayings}</Text>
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
        borderRadius: 15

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

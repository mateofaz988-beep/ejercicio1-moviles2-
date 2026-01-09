import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, Vibration, View } from 'react-native'
import React from 'react'

export default function WelcomeScreen({ navigation }: any) {
    function navegar() {
        navigation.navigate("Externa")
        Vibration.vibrate(2000)
    }


    return (
        <ImageBackground
            source={{ uri: "https://4kwallpapers.com/images/walls/thumbs_v/25025.jpg" }}
            style={styles.container}
        >
            <Text style={{ color: 'white', fontSize: 50 }}>Welcome</Text>

            <TouchableOpacity
                style={styles.btn}
                onPress={() => navigation.navigate("Tab")}
            >

                <View style={{ flexDirection: 'row-reverse' }}>
                    <Text style={{ fontSize: 23 }}>   Ir a lista Local</Text>
                    <Image
                        style={styles.img}
                        source={require("../assets/images/almuerzo-cohete.png")} />
                </View>
            </TouchableOpacity>


            <TouchableOpacity
                style={styles.btn2}
                onPress={() => navegar()}
            >
                <View style={{ flexDirection: 'row' }}>
                    <Text style={{ fontSize: 23 }}>Ir a lista Externa </Text>
                    <Image
                        style={styles.img}
                        source={require("../assets/images/calendario.png")} />
                </View>
            </TouchableOpacity>


        </ImageBackground>

    )
}

const styles = StyleSheet.create({
    img: {
        height: 32,
        width: 32,
        resizeMode: 'contain',
        marginLeft: 15
    },
    btn: {
        backgroundColor: "#287d28",
        height: 64,
        width: "85%",
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
        elevation: 12,
        marginVertical: 12,
        borderWidth: 5
    },
    btn2: {
        backgroundColor: "#666",
        height: 64,
        width: "85%",
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
        elevation: 5,
        marginVertical: 12,
        borderWidth: 5
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 25
    }
});
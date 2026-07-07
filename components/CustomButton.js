import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Colors from "../constants/Colors";

export default function CustomButton({
    title,
    onPress,
    color = Colors.primary,
    textColor = "#fff",
    style
}) {

    return (
        <TouchableOpacity
            style={[styles.button, { backgroundColor: color }, style]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Text style={[styles.text, { color: textColor }]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({

    button: {

        paddingVertical:15,

        borderRadius:14,

        alignItems:"center",

        justifyContent:"center",

        marginTop:10

    },

    text:{

        fontSize:16,

        fontWeight:"bold"

    }

});
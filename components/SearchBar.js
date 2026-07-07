import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TextInput, View } from "react-native";
import Colors from "../constants/Colors";

export default function SearchBar({
    value,
    onChangeText,
    placeholder="Buscar vacantes..."
}){

    return(

        <View style={styles.container}>

            <Ionicons
                name="search"
                size={22}
                color={Colors.textLight}
            />

            <TextInput

                placeholder={placeholder}

                value={value}

                onChangeText={onChangeText}

                style={styles.input}

            />

        </View>

    )

}

const styles=StyleSheet.create({

container:{

flexDirection:"row",

alignItems:"center",

backgroundColor:"#fff",

paddingHorizontal:15,

borderRadius:15,

height:55,

marginVertical:15,

borderWidth:1,

borderColor:Colors.border

},

input:{

flex:1,

marginLeft:10,

fontSize:16

}

});
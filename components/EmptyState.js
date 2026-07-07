import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import Colors from "../constants/Colors";

export default function EmptyState({

message="No hay información"

}){

return(

<View style={styles.container}>

<Ionicons

name="document-outline"

size={70}

color={Colors.textLight}

/>

<Text style={styles.text}>

{message}

</Text>

</View>

)

}

const styles=StyleSheet.create({

container:{

alignItems:"center",

justifyContent:"center",

padding:40

},

text:{

marginTop:15,

fontSize:16,

color:Colors.textLight,

textAlign:"center"

}

});
import { StyleSheet, Text, View } from "react-native";
import Colors from "../constants/Colors";

export default function SectionTitle({title}){

return(

<View style={styles.container}>

<Text style={styles.title}>

{title}

</Text>

</View>

)

}

const styles=StyleSheet.create({

container:{

marginTop:20,

marginBottom:10

},

title:{

fontSize:22,

fontWeight:"bold",

color:Colors.text

}

});
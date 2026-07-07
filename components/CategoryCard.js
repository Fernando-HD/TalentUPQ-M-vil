import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Colors from "../constants/Colors";

export default function CategoryCard({titulo}){

return(

<TouchableOpacity style={styles.card}>

<Text style={styles.title}>

{titulo}

</Text>

</TouchableOpacity>

)

}

const styles=StyleSheet.create({

card:{

backgroundColor:Colors.primaryLight,

padding:18,

borderRadius:18,

marginRight:12,

minWidth:120,

alignItems:"center"

},

title:{

fontWeight:"bold",

color:Colors.primary

}

});
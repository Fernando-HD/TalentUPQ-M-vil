import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Colors from "../constants/Colors";

export default function CompanyCard({empresa,onPress}){

return(

<TouchableOpacity

style={styles.card}

onPress={onPress}

>

<Text style={styles.text}>

{empresa}

</Text>

</TouchableOpacity>

)

}

const styles=StyleSheet.create({

card:{

backgroundColor:"#fff",

paddingVertical:18,

paddingHorizontal:22,

borderRadius:18,

marginRight:15,

shadowColor:"#000",

shadowOpacity:.08,

shadowRadius:5,

elevation:4

},

text:{

fontWeight:"bold",

fontSize:16,

color:Colors.primary

}

});
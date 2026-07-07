import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import {
    Ionicons
} from "@expo/vector-icons";

import Colors from "../constants/Colors";

export default function JobCard({

titulo,

empresa,

ubicacion,

salario,

modalidad,

onPress,

favorite=false

}){

return(

<TouchableOpacity

style={styles.card}

onPress={onPress}

activeOpacity={0.9}

>

<View style={styles.top}>

<Text style={styles.title}>

{titulo}

</Text>

<Ionicons

name={favorite?"heart":"heart-outline"}

size={24}

color="#E53935"

/>

</View>

<Text style={styles.company}>

{empresa}

</Text>

<View style={styles.info}>

<Ionicons

name="location-outline"

size={18}

color={Colors.primary}

/>

<Text style={styles.infoText}>

{ubicacion}

</Text>

</View>

<View style={styles.info}>

<Ionicons

name="cash-outline"

size={18}

color={Colors.success}

/>

<Text style={styles.infoText}>

{salario}

<View style={styles.footer}>

<TouchableOpacity>

<Text style={styles.detalle}>

Ver detalles →

</Text>

</TouchableOpacity>

</View>

</Text>

</View>

<View style={styles.badge}>

<Text style={styles.badgeText}>

{modalidad}

</Text>

</View>

</TouchableOpacity>

)

}

const styles=StyleSheet.create({

card:{

backgroundColor:"#fff",

borderRadius:20,

padding:18,

marginVertical:10,

shadowColor:"#000",

shadowOpacity:.08,

shadowOffset:{width:0,height:3},

shadowRadius:6,

elevation:4

},

top:{

flexDirection:"row",

justifyContent:"space-between"

},

title:{

fontWeight:"bold",

fontSize:20,

color:Colors.text

},

company:{

marginTop:5,

fontSize:16,

color:Colors.textLight

},

info:{

flexDirection:"row",

alignItems:"center",

marginTop:12

},

infoText:{

marginLeft:8,

fontSize:15

},

badge:{

marginTop:15,

alignSelf:"flex-start",

backgroundColor:Colors.primaryLight,

paddingHorizontal:15,

paddingVertical:7,

borderRadius:20

},

badgeText:{

fontWeight:"600",

color:Colors.primary

}

});
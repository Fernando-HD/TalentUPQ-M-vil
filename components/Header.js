import { StyleSheet, Text, View } from "react-native";
import Colors from "../constants/Colors";
import Avatar from "./Avatar";

export default function Header({

name="Fernando",

subtitle="Encuentra tu próximo empleo"

}){

return(

<View style={styles.container}>

<View>

<Text style={styles.hola}>

Hola 👋

</Text>

<Text style={styles.nombre}>

{name}

</Text>

<Text style={styles.subtitle}>

{subtitle}

</Text>

</View>

<Avatar size={55}/>

</View>

)

}

const styles=StyleSheet.create({

container:{

flexDirection:"row",

justifyContent:"space-between",

alignItems:"center",

marginVertical:20

},

hola:{

fontSize:18,

color:Colors.textLight

},

nombre:{

fontSize:28,

fontWeight:"bold",

color:Colors.text

},

subtitle:{

marginTop:4,

fontSize:15,

color:Colors.textLight

}

});
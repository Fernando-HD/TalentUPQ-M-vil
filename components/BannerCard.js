import { StyleSheet, Text, View } from "react-native";
import Colors from "../constants/Colors";

export default function BannerCard(){

    return(

        <View style={styles.banner}>

            <Text style={styles.title}>
                Encuentra el empleo de tus sueños
            </Text>

            <Text style={styles.subtitle}>
                Más de 25,000 vacantes disponibles para ti.
            </Text>

        </View>

    )

}

const styles=StyleSheet.create({

banner:{

backgroundColor:Colors.primary,

padding:25,

borderRadius:20,

marginBottom:20

},

title:{

fontSize:24,

fontWeight:"bold",

color:"#fff"

},

subtitle:{

marginTop:10,

fontSize:16,

color:"#fff"

}

});
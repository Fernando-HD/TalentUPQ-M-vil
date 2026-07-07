
import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function ConfiguracionScreen({navigation}){

const cerrarSesion=()=>{

Alert.alert(
"Sesión",
"Has cerrado sesión"
);

navigation.replace("Login");

}

return(

<View style={styles.container}>

<Text style={styles.title}>
Configuración
</Text>

<TouchableOpacity style={styles.option}>

<Text style={styles.text}>
Cambiar contraseña
</Text>

</TouchableOpacity>

<TouchableOpacity style={styles.option}>

<Text style={styles.text}>
Notificaciones
</Text>

</TouchableOpacity>

<TouchableOpacity style={styles.option}>

<Text style={styles.text}>
Acerca de
</Text>

</TouchableOpacity>

<TouchableOpacity
style={styles.logout}
onPress={cerrarSesion}
>

<Text style={styles.logoutText}>
Cerrar sesión
</Text>

</TouchableOpacity>

</View>

);

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#fff",
padding:20
},

title:{
fontSize:28,
fontWeight:"bold",
marginBottom:30
},

option:{
backgroundColor:"#F4F4F4",
padding:18,
borderRadius:10,
marginBottom:15
},

text:{
fontSize:18
},

logout:{
backgroundColor:"#FF3B30",
padding:18,
borderRadius:10,
marginTop:40
},

logoutText:{
color:"#fff",
fontWeight:"bold",
textAlign:"center",
fontSize:18
}

});
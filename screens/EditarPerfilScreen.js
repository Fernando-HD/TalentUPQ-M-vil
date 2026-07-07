import { useState } from 'react';

import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from 'react-native';

export default function EditarPerfilScreen(){

const[nombre,setNombre]=useState("Luis Fernando");
const[correo,setCorreo]=useState("luis@email.com");
const[telefono,setTelefono]=useState("4421234567");

const guardar=()=>{

Alert.alert(
"Perfil",
"Información actualizada correctamente"
);

}

return(

<ScrollView contentContainerStyle={styles.container}>

<Text style={styles.title}>
Editar Perfil
</Text>

<TextInput
style={styles.input}
value={nombre}
onChangeText={setNombre}
/>

<TextInput
style={styles.input}
value={correo}
onChangeText={setCorreo}
/>

<TextInput
style={styles.input}
value={telefono}
onChangeText={setTelefono}
/>

<TouchableOpacity
style={styles.button}
onPress={guardar}
>

<Text style={styles.buttonText}>
Guardar Cambios
</Text>

</TouchableOpacity>

</ScrollView>

);

}

const styles=StyleSheet.create({

container:{
padding:25,
backgroundColor:"#fff",
flexGrow:1,
justifyContent:"center"
},

title:{
fontSize:28,
fontWeight:"bold",
marginBottom:30
},

input:{
borderWidth:1,
borderColor:"#ccc",
borderRadius:10,
padding:15,
marginBottom:20
},

button:{
backgroundColor:"#FF6600",
padding:16,
borderRadius:10
},

buttonText:{
textAlign:"center",
fontWeight:"bold",
color:"#fff",
fontSize:18
}

});
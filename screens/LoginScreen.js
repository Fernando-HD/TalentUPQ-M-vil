import { useState } from 'react';

import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function LoginScreen({navigation}){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const login=()=>{

if(email==="" || password===""){
Alert.alert("Error","Completa todos los campos");
return;
}

navigation.replace("Home");

}

return(

<View style={styles.container}>

<Text style={styles.logo}>OCC</Text>

<Text style={styles.title}>
Iniciar Sesión
</Text>

<TextInput
placeholder="Correo"
style={styles.input}
keyboardType="email-address"
value={email}
onChangeText={setEmail}
/>

<TextInput
placeholder="Contraseña"
secureTextEntry
style={styles.input}
value={password}
onChangeText={setPassword}
/>

<TouchableOpacity
style={styles.button}
onPress={login}
>

<Text style={styles.buttonText}>
Ingresar
</Text>

</TouchableOpacity>

<TouchableOpacity
onPress={()=>navigation.navigate("Register")}
>

<Text style={styles.register}>

¿No tienes cuenta? Regístrate

</Text>

</TouchableOpacity>

</View>

);

}

const styles=StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
padding:25,
backgroundColor:"#fff"
},

logo:{
fontSize:55,
fontWeight:"bold",
textAlign:"center",
color:"#FF6600",
marginBottom:40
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
color:"#fff",
fontWeight:"bold",
textAlign:"center",
fontSize:18
},

register:{
marginTop:20,
textAlign:"center",
color:"#FF6600"
}

});
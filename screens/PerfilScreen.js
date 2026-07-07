import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function PerfilScreen({navigation}){

return(

<View style={styles.container}>

<View style={styles.avatar}>

<Text style={styles.avatarText}>
LF
</Text>

</View>

<Text style={styles.name}>
Luis Fernando
</Text>

<Text style={styles.email}>
luis@email.com
</Text>

<View style={styles.card}>

<Text style={styles.info}>
📱 4421234567
</Text>

<Text style={styles.info}>
📍 Querétaro
</Text>

<Text style={styles.info}>
🎓 Ingeniería en Sistemas
</Text>

<Text style={styles.info}>
💼 React Native Developer
</Text>

</View>

<TouchableOpacity
style={styles.button}
onPress={()=>navigation.navigate("EditarPerfil")}
>

<Text style={styles.buttonText}>
Editar Perfil
</Text>

</TouchableOpacity>

</View>

);

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F4F4F4",
alignItems:"center"
},

avatar:{
marginTop:60,
width:120,
height:120,
borderRadius:60,
backgroundColor:"#FF6600",
justifyContent:"center",
alignItems:"center"
},

avatarText:{
fontSize:42,
color:"#fff",
fontWeight:"bold"
},

name:{
fontSize:26,
fontWeight:"bold",
marginTop:20
},

email:{
fontSize:17,
color:"gray",
marginBottom:25
},

card:{
width:"90%",
backgroundColor:"#fff",
padding:20,
borderRadius:15
},

info:{
fontSize:18,
marginBottom:15
},

button:{
backgroundColor:"#FF6600",
padding:16,
marginTop:30,
width:"90%",
borderRadius:10
},

buttonText:{
textAlign:"center",
fontWeight:"bold",
fontSize:18,
color:"#fff"
}

});
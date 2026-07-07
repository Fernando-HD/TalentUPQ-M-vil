import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function VacanteDetalleScreen({ route }) {

  const { vacante } = route.params;

  const postularme = () => {

    Alert.alert(
      "Postulación",
      "¡Te has postulado correctamente!"
    );

  };

  return (

    <ScrollView style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.job}>
          {vacante.puesto}
        </Text>

        <Text style={styles.company}>
          {vacante.empresa}
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.title}>
          Información
        </Text>

        <Text style={styles.info}>
          📍 {vacante.ubicacion}
        </Text>

        <Text style={styles.info}>
          💰 {vacante.salario}
        </Text>

        <Text style={styles.info}>
          🕒 Tiempo Completo
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.title}>
          Descripción
        </Text>

        <Text style={styles.description}>
          Buscamos un desarrollador con experiencia en React Native,
          JavaScript, consumo de APIs REST y trabajo colaborativo
          utilizando metodologías ágiles.
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.title}>
          Requisitos
        </Text>

        <Text style={styles.requirement}>• React Native</Text>
        <Text style={styles.requirement}>• JavaScript ES6+</Text>
        <Text style={styles.requirement}>• Git y GitHub</Text>
        <Text style={styles.requirement}>• Consumo de APIs</Text>
        <Text style={styles.requirement}>• Trabajo en equipo</Text>

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={postularme}
      >
        <Text style={styles.buttonText}>
          Postularme
        </Text>
      </TouchableOpacity>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F5F5F5"
},

header:{
backgroundColor:"#FF6600",
padding:25,
paddingTop:55
},

job:{
fontSize:28,
fontWeight:"bold",
color:"#fff"
},

company:{
fontSize:18,
color:"#fff",
marginTop:8
},

card:{
backgroundColor:"#fff",
margin:18,
padding:18,
borderRadius:15,
elevation:3
},

title:{
fontSize:20,
fontWeight:"bold",
marginBottom:15
},

info:{
fontSize:17,
marginBottom:10
},

description:{
fontSize:16,
lineHeight:24
},

requirement:{
fontSize:16,
marginBottom:10
},

button:{
backgroundColor:"#FF6600",
margin:20,
padding:18,
borderRadius:12
},

buttonText:{
textAlign:"center",
color:"#fff",
fontWeight:"bold",
fontSize:18
}

});
import { useState } from "react";

import {
    FlatList,
    ScrollView,
    View
} from "react-native";

import FilterChip from "../components/FilterChip";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import SectionTitle from "../components/SectionTitle";

import GlobalStyles from "../styles/GlobalStyles";

export default function BuscarScreen({navigation}){

const[buscar,setBuscar]=useState("");

const[selectedCategoria,setSelectedCategoria]=useState("Todas");

const categorias=[

"Todas",

"Tecnología",

"Ventas",

"Diseño",

"Marketing",

"Finanzas"

];

const empleos=[

{

id:1,

titulo:"React Native",

empresa:"Google",

ubicacion:"Querétaro",

salario:"$45,000",

modalidad:"Remoto"

},

{

id:2,

titulo:"Python Backend",

empresa:"Amazon",

ubicacion:"CDMX",

salario:"$55,000",

modalidad:"Híbrido"

},

{

id:3,

titulo:"Diseñador UX",

empresa:"BBVA",

ubicacion:"Monterrey",

salario:"$35,000",

modalidad:"Presencial"

}

];

const resultado=empleos.filter((item)=>{

const coincideTitulo=item.titulo
.toLowerCase()
.includes(buscar.toLowerCase());

if(selectedCategoria==="Todas"){

return coincideTitulo;

}

return coincideTitulo;

});

return(

<ScrollView

style={GlobalStyles.container}

>

<View style={GlobalStyles.screenPadding}>

<SearchBar

value={buscar}

onChangeText={setBuscar}

/>

<SectionTitle

title="Categorías"

/>

<FlatList

horizontal

showsHorizontalScrollIndicator={false}

data={categorias}

keyExtractor={(item)=>item}

renderItem={({item})=>

<FilterChip

title={item}

selected={item===selectedCategoria}

onPress={()=>setSelectedCategoria(item)}

/>

}

/>

<SectionTitle

title="Resultados"

/>

{

resultado.map((empleo)=>(

<JobCard

key={empleo.id}

titulo={empleo.titulo}

empresa={empleo.empresa}

ubicacion={empleo.ubicacion}

salario={empleo.salario}

modalidad={empleo.modalidad}

onPress={()=>navigation.navigate("DetalleVacante")}

/>

))

}

</View>

</ScrollView>

)

}
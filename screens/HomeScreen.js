import { useState } from "react";
import {
    FlatList,
    ScrollView,
    View
} from "react-native";

import BannerCard from "../components/BannerCard";
import CategoryCard from "../components/CategoryCard";
import CompanyCard from "../components/CompanyCard";
import Header from "../components/Header";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import SectionTitle from "../components/SectionTitle";

import GlobalStyles from "../styles/GlobalStyles";

export default function HomeScreen({navigation}){

const [buscar,setBuscar]=useState("");

const empresas=[

{id:1,nombre:"Google"},
{id:2,nombre:"Microsoft"},
{id:3,nombre:"Amazon"},
{id:4,nombre:"Meta"}

];

const categorias=[

{id:1,nombre:"Tecnología"},
{id:2,nombre:"Marketing"},
{id:3,nombre:"Ventas"},
{id:4,nombre:"Finanzas"}

];

const empleos=[

{
id:1,
titulo:"React Native Developer",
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
salario:"$50,000",
modalidad:"Híbrido"
},

{
id:3,
titulo:"Full Stack",
empresa:"Microsoft",
ubicacion:"Guadalajara",
salario:"$55,000",
modalidad:"Presencial"
}

];

return(

<ScrollView
style={GlobalStyles.container}
showsVerticalScrollIndicator={false}
>

<View style={GlobalStyles.screenPadding}>

<Header
name="Fernando"
/>

<SearchBar
value={buscar}
onChangeText={setBuscar}
/>

<BannerCard/>

<SectionTitle
title="Categorías"
/>

<FlatList

horizontal

showsHorizontalScrollIndicator={false}

data={categorias}

keyExtractor={item=>item.id.toString()}

renderItem={({item})=>

<CategoryCard
titulo={item.nombre}
/>

}

/>

<SectionTitle
title="Empresas Destacadas"
/>

<FlatList

horizontal

showsHorizontalScrollIndicator={false}

data={empresas}

keyExtractor={item=>item.id.toString()}

renderItem={({item})=>

<CompanyCard

empresa={item.nombre}

/>

}

/>

<SectionTitle
title="Vacantes recomendadas"
/>

{

empleos.map((empleo)=>(

<JobCard

key={empleo.id}

titulo={empleo.titulo}

empresa={empleo.empresa}

ubicacion={empleo.ubicacion}

salario={empleo.salario}

modalidad={empleo.modalidad}

onPress={()=>navigation.navigate("DetalleVacante",{empleo})}

/>

))

}

</View>

</ScrollView>

)

}
import { Image, StyleSheet } from "react-native";

export default function Avatar({uri,size=60}){

return(

<Image

source={
  uri
    ? { uri }
    : { uri: "https://ui-avatars.com/api/?name=Usuario&background=0057B8&color=fff" }
}

style={[styles.image,{width:size,height:size,borderRadius:size/2}]}

/>

)

}

const styles=StyleSheet.create({

image:{

resizeMode:"cover"

}

});
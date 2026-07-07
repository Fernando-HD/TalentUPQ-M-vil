import {
    StyleSheet,
    Text,
    TouchableOpacity
} from "react-native";

import Colors from "../constants/Colors";

export default function FilterChip({

    title,

    selected,

    onPress

}){

return(

<TouchableOpacity

style={[

styles.container,

selected&&styles.selected

]}

onPress={onPress}

>

<Text

style={[

styles.text,

selected&&styles.selectedText

]}

>

{title}

</Text>

</TouchableOpacity>

)

}

const styles=StyleSheet.create({

container:{

paddingHorizontal:20,

paddingVertical:12,

backgroundColor:"#fff",

borderRadius:25,

marginRight:10,

borderWidth:1,

borderColor:Colors.border

},

selected:{

backgroundColor:Colors.primary,

borderColor:Colors.primary

},

text:{

fontWeight:"600",

color:Colors.text

},

selectedText:{

color:"#fff"

}

});
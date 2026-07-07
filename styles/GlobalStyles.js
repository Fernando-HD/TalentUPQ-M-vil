import { StyleSheet } from "react-native";
import Colors from "../constants/Colors";

export default StyleSheet.create({

    container:{

        flex:1,

        backgroundColor:Colors.background

    },

    screenPadding:{

        padding:20

    },

    card:{

        backgroundColor:Colors.white,

        borderRadius:18,

        padding:18,

        marginVertical:10,

        shadowColor:"#000",

        shadowOpacity:0.1,

        shadowOffset:{

            width:0,

            height:3

        },

        shadowRadius:8,

        elevation:4

    },

    title:{

        fontSize:26,

        fontWeight:"bold",

        color:Colors.text

    },

    subtitle:{

        fontSize:18,

        color:Colors.textLight

    },

    button:{

        backgroundColor:Colors.primary,

        padding:15,

        borderRadius:12,

        alignItems:"center"

    },

    buttonText:{

        color:"#fff",

        fontWeight:"bold",

        fontSize:16

    },

    input:{

        backgroundColor:"#fff",

        borderWidth:1,

        borderColor:Colors.border,

        borderRadius:12,

        padding:15,

        marginVertical:8

    }

});
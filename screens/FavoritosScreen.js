import { View } from "react-native";
import EmptyState from "../components/EmptyState";
import GlobalStyles from "../styles/GlobalStyles";

export default function FavoritosScreen(){

    return(

        <View style={[GlobalStyles.container,GlobalStyles.screenPadding]}>

            <EmptyState
                message="Todavía no tienes vacantes favoritas."
            />

        </View>

    )

}
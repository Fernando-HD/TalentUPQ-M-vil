import { View } from "react-native";
import EmptyState from "../components/EmptyState";
import GlobalStyles from "../styles/GlobalStyles";

export default function MisPostulacionesScreen(){

    return(

        <View style={[GlobalStyles.container,GlobalStyles.screenPadding]}>

            <EmptyState
                message="Aún no te has postulado."
            />

        </View>

    )

}
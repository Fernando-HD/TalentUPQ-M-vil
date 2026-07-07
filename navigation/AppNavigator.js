import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ConfiguracionScreen from "../screens/ConfiguracionScreen";
import EditarPerfilScreen from "../screens/EditarPerfilScreen";
import LoginScreen from "../screens/LoginScreen";
import MisPostulacionesScreen from "../screens/MisPostulacionesScreen";
import PerfilScreen from "../screens/PerfilScreen";
import RegisterScreen from "../screens/RegisterScreen";
import VacanteDetalleScreen from "../screens/VacanteDetalleScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (

    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
      }}
    >

      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />

      <Stack.Screen
        name="Home"
        component={BottomTabs}
      />

      <Stack.Screen
        name="VacanteDetalle"
        component={VacanteDetalleScreen}
      />

      <Stack.Screen
        name="Perfil"
        component={PerfilScreen}
      />

      <Stack.Screen
        name="EditarPerfil"
        component={EditarPerfilScreen}
      />

      <Stack.Screen
        name="MisPostulaciones"
        component={MisPostulacionesScreen}
      />

      <Stack.Screen
        name="Configuracion"
        component={ConfiguracionScreen}
      />

    </Stack.Navigator>

  );

}
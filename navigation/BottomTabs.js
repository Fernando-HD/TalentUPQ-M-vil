import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Colors from "../constants/Colors";

import BuscarScreen from "../screens/BuscarScreen";
import FavoritosScreen from "../screens/FavoritosScreen";
import HomeScreen from "../screens/HomeScreen";
import MisPostulacionesScreen from "../screens/MisPostulacionesScreen";
import PerfilScreen from "../screens/PerfilScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {

    return (

        <Tab.Navigator

            screenOptions={({ route }) => ({

                headerShown: false,

                tabBarActiveTintColor: Colors.primary,

                tabBarInactiveTintColor: "#999",

                tabBarStyle: {

                    height: 70,

                    paddingBottom: 8,

                    paddingTop: 8,

                    borderTopWidth: 0,

                    elevation: 10,

                    shadowOpacity: .15,

                    borderTopLeftRadius: 20,

                    borderTopRightRadius: 20

                },

                tabBarIcon: ({ color, size }) => {

                    let icon;

                    switch (route.name) {

                        case "Inicio":
                            icon = "home";
                            break;

                        case "Buscar":
                            icon = "search";
                            break;

                        case "Favoritos":
                            icon = "heart";
                            break;

                        case "Postulaciones":
                            icon = "briefcase";
                            break;

                        case "Perfil":
                            icon = "person";
                            break;

                        default:
                            icon = "ellipse";
                    }

                    return (
                        <Ionicons
                            name={icon}
                            size={size}
                            color={color}
                        />
                    );

                }

            })}

        >

            <Tab.Screen
                name="Inicio"
                component={HomeScreen}
            />

            <Tab.Screen
                name="Buscar"
                component={BuscarScreen}
            />

            <Tab.Screen
                name="Favoritos"
                component={FavoritosScreen}
            />

            <Tab.Screen
                name="Postulaciones"
                component={MisPostulacionesScreen}
            />

            <Tab.Screen
                name="Perfil"
                component={PerfilScreen}
            />

        </Tab.Navigator>

    );

}
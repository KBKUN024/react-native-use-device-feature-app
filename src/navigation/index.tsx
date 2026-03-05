import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Colors } from "../constants/Colors";
import {
  NavigationContainer,
  useTheme,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import { LoadingOverlay } from "../components/ui/LoadingOverlay";
import { AllPlaces } from "./screens/AllPlaces";
import { AddPlace } from "./screens/AddPlace";
import { PlaceDetail } from "./screens/PlaceDetail";
import { Map } from "./screens/Map";
import { IconButton } from "../components/ui/IconButton";

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: Colors.gray700,
        contentStyle: { backgroundColor: Colors.gray700 },
      }}
    >
      <Stack.Screen
        name="AllPlaces"
        component={AllPlaces}
        options={({ navigation }) => ({
          title: "Your Favorite Places",
          headerRight: ({ tintColor }) => (
            <IconButton
              icon="add"
              color={tintColor as string}
              size={24}
              onPress={() => navigation.navigate("AddPlace")}
            />
          ),
        })}
      />
      <Stack.Screen
        name="AddPlace"
        component={AddPlace}
        options={{
          title: "Add a New Place",
          headerBackButtonDisplayMode: "minimal",
        }}
      />
      <Stack.Screen name="Map" component={Map} />
      <Stack.Screen name="PlaceDetail" component={PlaceDetail} />
    </Stack.Navigator>
  );
}

export default function Navigation() {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}

import { Drawer } from "expo-router/drawer";
import { View, Text } from "react-native";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{ headerShown: false }}
      drawerContent={() => (
        <View style={{ flex: 1, padding: 20 }}>
          <Text>Menu lateral aqui</Text>
        </View>
      )}
    >
      <Drawer.Screen name="(tabs)" />
    </Drawer>
  );
}

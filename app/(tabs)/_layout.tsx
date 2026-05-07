import MiniPlayer from "@/components/player/MiniPlayer";
import { Tabs } from "expo-router";
import { View } from "react-native";

export default function TabLayout() {
  return (
    // Si el Provider está en un nivel superior (ej. app/_layout.tsx), mejor.
    <View style={{ flex: 1 }}>
      <Tabs screenOptions={{ headerShown: false }} />
      <MiniPlayer /> 
    </View>
  );
}
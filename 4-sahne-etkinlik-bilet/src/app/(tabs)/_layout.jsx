import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: "#09090B" },
        tabBarActiveTintColor: "#D4FF3F",
        tabBarInactiveTintColor: "rgba(255,255,255,0.4)",
        tabBarLabelStyle: { fontFamily: "SpaceGrotesk_500Medium", fontSize: 11 },
        tabBarStyle: {
          backgroundColor: "#09090B",
          borderTopColor: "rgba(255,255,255,0.06)",
          paddingTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Keşfet",
          tabBarIcon: ({ color, size }) => <Ionicons name="compass" size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="tickets"
        options={{
          title: "Biletlerim",
          tabBarBadge: 3, // DİNAMİK OLCAK
          tabBarBadgeStyle: {
            backgroundColor: "#D4FF3F",
            color: "#09090B",
            fontFamily: "SpaceGrotesk_700Bold",
          },
          tabBarIcon: ({ color, size }) => <Ionicons name="ticket" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;

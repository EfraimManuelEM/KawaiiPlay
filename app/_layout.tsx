import { Stack, Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
      name="index"
      options={{
        title: "Animes",
        tabBarLabel: "Animes",
        headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
      }}
      />

      <Tabs.Screen
        name="(manga)/manga"
        options={{
          title: "Mangás",
          tabBarLabel: "Mangás",
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="tv-outline" color={color} size={size} />
          ),
        }}
      />

            <Tabs.Screen
        name="(an)/an"
        options={{
          title: "Sobre",
          tabBarLabel: "Sobre",
          headerShown: true,
           tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  )
}
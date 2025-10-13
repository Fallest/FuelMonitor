import { Tabs } from "expo-router";
import React from "react";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { TabBarIcon } from "@components/navigation/TabBarIcon";
import { Colors } from "../../customTypes/Colors";
import { useColorScheme } from "@hooks/useColorScheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "dark"].tint,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Stats",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon
              name={focused ? "stats-chart" : "stats-chart-outline"}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="tripsMain"
        options={{
          title: "Trips",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon
              name={focused ? "navigate" : "navigate-outline"}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="placesMain"
        options={{
          title: "Places",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon
              name={focused ? "location" : "location-outline"}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="refuelsMain"
        options={{
          title: "Refuels",
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <MaterialCommunityIcons
                name="gas-station"
                size={24}
                color={color}
              />
            ) : (
              <MaterialCommunityIcons
                name="gas-station-outline"
                size={24}
                color={color}
              />
            ),
        }}
      />
      <Tabs.Screen
        name="vehiclesMain"
        options={{
          title: "Vehicles",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name={focused ? "car" : "car-outline"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="configuration"
        options={{
          title: "Configuration",
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name={focused ? "settings" : "settings-outline"} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

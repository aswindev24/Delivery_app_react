import React from "react";
import { Platform, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// Import your screens
import AdminHomeScreen from "./AdminHomeScreen";
import DeliveryBoys from "./DeliveryBoys";
import Dispatch from "./Dispatch";
import Track from "./Track";

const Tab = createBottomTabNavigator();

// Tab Icon Component
const TabIcon = ({ emoji, focused }: { emoji: string; focused: boolean }) => (
  <Text
    style={{
      fontSize: focused ? 24 : 20,
      opacity: focused ? 1 : 0.6,
      transform: [{ scale: focused ? 1.1 : 1 }],
    }}
  >
    {emoji}
  </Text>
);

export default function AdminHome() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // hide header
        tabBarActiveTintColor: "#6366F1", // Indigo
        tabBarInactiveTintColor: "#9CA3AF", // Gray
        tabBarHideOnKeyboard: true, // hide bar when keyboard opens
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#E5E7EB", // light gray
          height: Platform.OS === "ios" ? 90 : 65, // shorter for Android
          paddingBottom: Platform.OS === "ios" ? 25 : 8,
          paddingTop: 8,
          elevation: 6, // Android shadow
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={AdminHomeScreen}
        options={{
          tabBarLabel: "Dashboard",
          tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="DeliveryBoys"
        component={DeliveryBoys}
        options={{
          tabBarLabel: "Drivers",
          tabBarIcon: ({ focused }) => <TabIcon emoji="👥" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Dispatch"
        component={Dispatch}
        options={{
          tabBarLabel: "Dispatch",
          tabBarIcon: ({ focused }) => <TabIcon emoji="📦" focused={focused} />,
          tabBarBadge: 5, // shows number badge
          tabBarBadgeStyle: { backgroundColor: "#EF4444", color: "#fff" }, // red badge
        }}
      />
      <Tab.Screen
        name="Track"
        component={Track}
        options={{
          tabBarLabel: "Track",
          tabBarIcon: ({ focused }) => <TabIcon emoji="📍" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

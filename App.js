import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import AdminHome from './AdminHome'; // Your tab navigator
import login from './login'; // Add your login screen
import Add_deliveryboy from './Add_deliveryboy';
import ViewDrivers from './ViewDrivers';
import EditDriver from './EditDriver';
import AssignRoutesToDriver from './AssignRoutesToDriver';
import PreTaskAssign from './PreTaskAssign';
import DestinationOrders from './DestinationOrders';


const Stack = createStackNavigator();

export default function AdminApp() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* Login Screen */}
        <Stack.Screen 
          name="Login" 
          component={login} 
          options={{ headerShown: false }}
        />

        {/* Admin Home */}
        <Stack.Screen 
          name="AdminHome" 
          component={AdminHome} 
          options={{ headerShown: false }}
        />

        {/* Other Admin Screens */}
        <Stack.Screen 
          name="AddDeliveryBoy" 
          component={Add_deliveryboy} 
          options={{ headerShown: false }}
        />
        
        <Stack.Screen 
          name="ViewDrivers" 
          component={ViewDrivers} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="EditDriver" 
          component={EditDriver} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="AssignRoutesToDriver" 
          component={AssignRoutesToDriver} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="PreTaskAssign" 
          component={PreTaskAssign} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
            name="DestinationOrders" 
            component={DestinationOrders} 
            options={{ headerShown: false }}
        />

        {/* ✅ New DestinationOrders screen */}
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import * as React from 'react';
import { MenuScreen } from './src/presentation/views/menu/Menu';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from './src/presentation/views/home/Home';
import { RegisterScreen } from './src/presentation/views/register/Register';
import { ProfileInfoScreen } from './src/presentation/views/profile/info/ProfileInfo';
import { PedidoScreen } from './src/presentation/views/pedido/Pedido';
import { InventarioScreen } from './src/presentation/views/inventario/Inventario';
import { FacturasScreen } from './src/presentation/views/facturas/Facturas';
import { CotizacionesScreen } from './src/presentation/views/cotizaciones/Cotizaciones';
import { AnotacionesScreen } from './src/presentation/views/anotaciones/Anotaciones';

export type RootStackParamList = {
  HomeScreen: undefined;
  RegisterScreen: undefined;
  ProfileInfoScreen: undefined;

  MenuScreen: undefined;
  PedidoScreen: undefined;
  InventarioScreen: undefined;
  FacturasScreen: undefined;
  CotizacionesScreen: undefined;
  AnotacionesScreen: undefined;
}

const Stack = createNativeStackNavigator <RootStackParamList> ();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
        />
        <Stack.Screen
          name="RegisterScreen"
          component={RegisterScreen}
          options={{
            headerShown: true,
            title: "Registro",
          }}
        />
        <Stack.Screen
          name="ProfileInfoScreen"
          component={ProfileInfoScreen}
        />
        <Stack.Screen
        name="MenuScreen"
        component={MenuScreen}
         />

         <Stack.Screen
         name="PedidoScreen"
         component={PedidoScreen}
         />

         <Stack.Screen
         name="InventarioScreen"
         component={InventarioScreen}
         />

         <Stack.Screen
         name="FacturasScreen"
         component={FacturasScreen}
         />

         <Stack.Screen
         name="CotizacionesScreen"
         component={CotizacionesScreen}
         />

         <Stack.Screen
         name="AnotacionesScreen"
         component={AnotacionesScreen}
         />    
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import index from './screens/index';
import PhoneLogginScreen from './screens/Phone-Loggin-Screen';
import FacebookLoginScreen from './screens/test';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={index} // Oculta o cabeçalho para a tela de login
        />
        <Stack.Screen
          name="PhoneLogin"
          component={PhoneLogginScreen}
        // Não ocultar o cabeçalho para mostrar o botão "Voltar"
        />
        <Stack.Screen
          name="FaceBookLogin"
          component={FacebookLoginScreen}
        // Não ocultar o cabeçalho para mostrar o botão "Voltar"
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

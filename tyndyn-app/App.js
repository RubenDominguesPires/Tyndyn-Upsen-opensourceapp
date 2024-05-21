import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from './styles'; // Importe os estilos do arquivo externo
import logo from './assets/187cc35bc1a087637289eab5bf381842d4dba8fc.jpg'; // Importe o logo da sua empresa
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const LoginScreen = (NavigationContainer) => {
  const FacebookLogin = () => {
    // Implemente a lógica de login com Facebook aqui
    console.log('Login com Facebook');
  };

  const AppleLogin = () => {
    // Implemente a lógica de login com Apple aqui
    console.log('Login com Apple');
  };

  const PhoneLogin = () => {
    
    console.log('Login com Número de Telefone');
  };

  return (
    <View style={styles.container}>
      {/* Logo da empresa */}
      <Image source={logo} style={styles.logo} resizeMode="cover" />

      {/* Nome da empresa */}
      <Text style={styles.companyName}>Tyndyn</Text>

      {/* Título do formulário de login/registo */}
      <Text style={styles.title}>Faça Login ou Registe-se</Text>

      {/* Botões de login */}
      <TouchableOpacity style={styles.loginButton} onPress={FacebookLogin}>
        <Text style={styles.buttonText}>Entrar com Facebook</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.loginButton} onPress={AppleLogin}>
        <Text style={styles.buttonText}>Entrar com Apple</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.loginButton} onPress={PhoneLogin}>
        <Text style={styles.buttonText}>Entrar com Número de Telefone</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

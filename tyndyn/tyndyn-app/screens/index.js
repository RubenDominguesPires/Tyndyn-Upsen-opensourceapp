import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from "../styles"; // Importe os estilos do arquivo externo
import logo from '../assets/187cc35bc1a087637289eab5bf381842d4dba8fc.jpg'; // Importe o logo da sua empresa
import { useNavigation } from '@react-navigation/native'; // Importação do hook useNavigation

const LoginScreen = () => {
  const navigation = useNavigation(); // Obtém o objeto de navegação

  const FacebookLogin = () => {
    navigation.navigate('FaceBookLogin')
    console.log('Login com Facebook');
  };

  const AppleLogin = () => {
    console.log('Login com Apple');
  };

  const PhoneLogin = () => {
    navigation.navigate('PhoneLogin'); // Redireciona para a tela PhoneLogin
    console.log('working');
  };

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} resizeMode="cover" />

      <Text style={styles.companyName}>Tyndyn</Text>
      <Text style={styles.title}>Faça Login ou Registe-se</Text>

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

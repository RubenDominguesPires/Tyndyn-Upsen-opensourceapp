import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from "../styles"; // Importe os estilos do arquivo externo
import logo from '../assets/187cc35bc1a087637289eab5bf381842d4dba8fc.jpg'; // Importe o logo da sua empresa
import { useNavigation } from '@react-navigation/native'; // Importação do hook useNavigation
import Icon from 'react-native-vector-icons/FontAwesome'; // Importe o ícone do FontAwesome


const LoginScreen = () => {
  const navigation = useNavigation(); // Obtém o objeto de navegação

  const FacebookLogin = () => {
    navigation.navigate('FaceBookLogin')
    console.log('FaceBook navigation working');
  };

  const AppleLogin = () => {
    navigation.navigate('AppleLogin')
    console.log('Apple navigation working');
  };

  const PhoneLogin = () => {
    navigation.navigate('PhoneLogin'); // Redireciona para a tela PhoneLogin
    console.log('Phone navigation working');
  };

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} resizeMode="cover" />

      <Text style={styles.companyName}>tyndyn</Text>
      <Text style={styles.title}>DA EL PRIMER PASO</Text>
      <TouchableOpacity style={[styles.loginButton, styles.appleLoginButton]} onPress={AppleLogin}>
        <Text style={styles.buttonText}> <Icon name='apple' size={20} color="#fff" style={styles.IconLogo} />  Continuar con Apple</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.loginButton, styles.facebookLoginButton]} onPress={FacebookLogin}>
        <Text style={styles.buttonText}> <Icon name='facebook' size={20} color="#fff" style={styles.IconLogo} />  Continuar con Facebook</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.loginButton, styles.phoneLoginButton_background]} onPress={PhoneLogin}>
        <Text style={[styles.buttonText, styles.phoneLoginButton_innerText]}> <Icon name='phone' size={20} color="#fff" style={[styles.IconLogo, styles.phoneLoginButton_iconLogo]} />  Utilizar número de teléfono</Text>
      </TouchableOpacity>
      <Text style={{ marginTop: 20 }}>Al registrarte, aceptas nuestras <Text style={{ textDecorationLine: "underline" }}>Condiciones</Text>.</Text>
      <Text>Consulta cómo utilizamos tus datos en nuestra</Text>
      <Text style={{ textDecorationLine: "underline" }}>Política de privacidad.</Text>
      <Text>No publicamos nada en Facebook</Text>
    </View>
  );
};

export default LoginScreen;

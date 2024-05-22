import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import styles from './screenStyles/phone-login-styles';
import { CountryList } from "react-native-country-codes-picker";

const PhoneLoginScreen = () => {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cuál es tu número?</Text>
      <Text style={styles.text}>Protegemos nuestra comunidad garantizando que cada perfil en Tyndyn es real.</Text>
    </View >

  );
};

export default PhoneLoginScreen
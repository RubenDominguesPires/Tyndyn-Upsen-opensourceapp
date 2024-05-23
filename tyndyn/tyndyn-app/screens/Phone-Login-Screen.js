import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import PhoneInput from "react-native-phone-number-input";
import styles from './screenStyles/phone-login-styles';
import Icon from 'react-native-vector-icons/FontAwesome';
const PhoneLoginScreen = () => {
  const [value, setValue] = useState("");
  const [formattedValue, setFormattedValue] = useState("");
  const [valid, setValid] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const phoneInput = useRef(null);

  const handleCheckPhoneNumber = () => {
    const checkValid = phoneInput.current?.isValidNumber(value);
    setShowMessage(true);
    setValid(checkValid ? checkValid : false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¿Cuál es tu número?</Text>
      <Text style={styles.text}>
        Protegemos nuestra comunidad garantizando que cada perfil en Tyndyn es
        real.
      </Text>
      <View style={styles.phoneInputContainer}>
        <PhoneInput
          ref={phoneInput}
          defaultValue={value}
          defaultCode="ES"
          placeholder="Numéro de Teléfono"
          layout="first"
          onChangeText={(text) => {
            setValue(text);
          }}
          onChangeFormattedText={(text) => {
            setFormattedValue(text);
          }}
          withDarkTheme
          withShadow
          autoFocus
        />
      </View>
      <View style={styles.subtitle_container}>
        <Icon name="lock" />
        <Text> Nunca lo compartiremos con nadie más y no aparecerá en tu perfil</Text>
      </View>
      {/* <TouchableOpacity onPress={handleCheckPhoneNumber}>
        <Text style={styles.check}>Check</Text>
      </TouchableOpacity>
      {showMessage && (                                           PHONE NUMER CHECK
        <View style={styles.Validation_message}>
          <Text>Value: {value}</Text>
          <Text>Formatted Value: {formattedValue}</Text>
          <Text>Valid: {valid ? "true" : "false"}</Text>
        </View>
      )} */}
    </View>
  );
};

export default PhoneLoginScreen;

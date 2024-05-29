import React, { useState } from "react";
import { View, Text, TextInput, Button, TouchableOpacity, Alert } from "react-native";
import styles from './screenStyles/NameSubmit-Style';
import { ProgressBar, MD3Colors } from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome';

const NameSubmit = () => {
  const [name, setName] = useState('');
  const [step, setStep] = useState(1);
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    // Perform form submission logic
    console.log("Form submitted with name:", name);
  };

  return (
    <View style={styles.container}>
      {step === 1 && (
        <>
          <ProgressBar progress={0.15} theme={{ colors: { primary: 'black' } }} style={{ marginTop: 20 }} />
          <Text style={styles.title}>¿Cómo te llamas?</Text>
          <Text style={styles.text}>Ten en cuenta que no podrás cambiarlo más adelante.</Text>
          <Text style={{ marginLeft: 8 }}>Nombre</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={name}
              keyboardType='default'
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChangeText={setName}
            />
            <View style={styles.bottomBorder} />
          </View>
          <View style={styles.subtitle_container}>
            <Icon name="eye" style={styles.EyeIcon} />
            <Text style={styles.subtitle}>Este aparecerá en tu perfil.</Text>
            <TouchableOpacity onPress={handleNext} >
              <View style={styles.circle}>
                <Icon name="check" />
              </View>
            </TouchableOpacity>
          </View>
        </>
      )}
      {step === 2 && (
        <>
          <ProgressBar progress={0.30} theme={{ colors: { primary: 'black' } }} style={{ marginTop: 20 }} />
          <Text style={styles.title_page2}>Añade tus dos primeras fotos</Text>
          <Text style={styles.text_page2}>¡Y que salgas tú! Ya seas tú con tu mascota, de tapas o en tu rincón favorito 🐈🍕🏖️</Text>
          <Button title="Previous" onPress={handlePrevious} />
          <Button title="Submit" onPress={handleSubmit} />
        </>
      )}
    </View>
  );
};

export default NameSubmit;

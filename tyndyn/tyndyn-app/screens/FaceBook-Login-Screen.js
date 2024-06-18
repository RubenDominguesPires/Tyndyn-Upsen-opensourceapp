import React, { useState, useEffect } from "react";
import {
  View, Text, Image, TouchableOpacity,
  StyleSheet, Alert
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import styles from './screenStyles/facebook-login-style';

const FacebookLoginScreen = () => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "Sorry, we need camera roll permission to upload images."
        );
      }
    })();
  }, []);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setFile(result.assets[0].uri);
        setError(null);
      } else {
        setError("No image selected or operation cancelled.");
      }
    } catch (error) {
      console.error(error);
      setError("An error occurred while picking the image.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add Image:</Text>

      <TouchableOpacity style={styles.button} onPress={pickImage}>
        {!file && <Text style={{ fontSize: 30 }}>+</Text>}
        {file && (
          <View>
            <Image source={{ uri: file }} style={styles.image} />
          </View>
        )}
      </TouchableOpacity>

      {/* Display error message if there's an error */}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export default FacebookLoginScreen;

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

const FacebookLoginScreen = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://192.168.1.13:8000/api/profile')
      .then((response) => response.json())
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {profile ? (
        <>
          <Text style={styles.text}>ID: {profile.id}</Text>
          <Text style={styles.text}>Username: {profile.username}</Text>
          <Text style={styles.text}>Date of Birth: {profile.dob}</Text>
          <Text style={styles.text}>Gender: {profile.gender}</Text>
          <Text style={styles.text}>Location: {profile.location}</Text>
          <Text style={styles.text}>Bio: {profile.bio}</Text>
          <Text style={styles.text}>Notifications: {profile.notifications ? 'Enabled' : 'Disabled'}</Text>
          <Text style={styles.text}>Show Gender: {profile.show_gender ? 'Yes' : 'No'}</Text>
          <Text style={styles.text}>Mode: {profile.mode}</Text>
        </>
      ) : (
        <Text style={styles.text}>No profile data available</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default FacebookLoginScreen;


import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

export default function HomeScreen() {

  // State variables
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  // Register button function
  const handleRegister = () => {
  if (
    patientName.trim() === '' ||
    age.trim() === '' ||
    mobile.trim() === '' ||
    password.trim() === ''
  ) {
    setMessage('Please fill all fields');
    return;
  }

  if (mobile.length !== 10) {
    setMessage('Enter valid 10-digit mobile number');
    return;
  }

  setMessage(`Registration Successful! Welcome ${patientName}`);
};

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Patient Registration
      </Text>

      {/* Patient Name */}
      <Text style={styles.label}>Patient Name</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter patient name"
        value={patientName}
        onChangeText={setPatientName}
      />

      {/* Age */}
      <Text style={styles.label}>Age</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter age"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      {/* Mobile Number */}
      <Text style={styles.label}>Mobile Number</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter mobile number"
        // keyboardType="phone-pad"
        maxLength={10}
        value={mobile}
        onChangeText={setMobile}
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter password"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />

      {/* Register Button */}
      <Button
        title="Register"
        onPress={handleRegister}
      />
      <Text style={{ color: 'green', marginTop: 15 }}>
       {message}
        </Text>

    </ScrollView>
  );
}

// Styles
const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },

});

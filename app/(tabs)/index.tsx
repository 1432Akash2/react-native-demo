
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

  <ScrollView contentContainerStyle={styles.container}  showsVerticalScrollIndicator={false}>

    <Text style={styles.title}>Patient Registration</Text>

    <Text style={styles.label}>Our Patients</Text>

    <ScrollView   showsVerticalScrollIndicator={false}>

      <View style={styles.card}>
        <Text>Akash</Text>
        <Text>Age: 24</Text>
      </View>

      <View style={styles.card}>
        <Text>Rahul</Text>
        <Text>Age: 30</Text>
      </View>

      <View style={styles.card}>
        <Text>Priya</Text>
        <Text>Age: 28</Text>
      </View>

    </ScrollView>

  </ScrollView>

  );
}

// Styles
const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'flex-start',
    backgroundColor: '#ffffff',
   
  },
  card: {
  width: 150,
  height: 100,
  backgroundColor: '#e6f2ff',
  padding: 15,
  marginRight: 10,
  borderRadius: 10,
  justifyContent: 'center',
  alignItems: 'center',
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

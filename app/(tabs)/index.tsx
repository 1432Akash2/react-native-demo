
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {

  const [name, setName] = useState('');
  const [naame, setNaame] = useState('');

  const handleSubmit = () => {
    console.log('User Name:', name+" "+naame);
  };
  const Clear = () => {
    setName("")
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>User Profile</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder='enter your nickname'
        value={name}
        onChangeText={setName}
/>
      <Button title="clear" onPress={Clear}></Button>
      <Text style={styles.welcome}>
        Welcome, {name || 'Guest'}!
      </Text>

      <Button
        title="Submit"
        onPress={handleSubmit}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 12,
    borderRadius: 8,
  },
  welcome: {
    fontSize: 20,
  },
});

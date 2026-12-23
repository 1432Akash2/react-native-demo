import { View, Text, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {

  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Patient Count
      </Text>

      <Text style={styles.count}>
        {count}
      </Text>

      <Button
        title="Add Patient"
        onPress={() => setCount(count + 1)}
      />

      <Button
        title="Remove Patient"
        onPress={() => setCount(count - 1)}
      />

      <Button
        title="Reset"
        onPress={() => setCount(0)}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },

  count: {
    fontSize: 40,
    fontWeight: 'bold',
  },
});
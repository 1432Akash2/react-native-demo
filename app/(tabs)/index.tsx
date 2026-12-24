
import { View, Text, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {

  const [count, setCount] = useState(10);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    setCount(count - 1);
  };

  const reset=()=>{
    setCount(10);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Counter App</Text>

      <Text style={styles.count}>{count}</Text>

      <Button title="Increase +" onPress={increaseCount} />

      <Button title="Decrease -" onPress={decreaseCount} disabled={count===0}/>

      <Button title="reset" onPress={reset}/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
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

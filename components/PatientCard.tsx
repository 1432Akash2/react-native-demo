import { View, Text, StyleSheet } from 'react-native';

type PatientCardProps = {
  name: string;
  age: number;
  department: string;
};

export default function PatientCard({
  name,
  age,
  department,
}: PatientCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>Patient: {name}</Text>
      <Text>Age: {age}</Text>
      <Text>Department: {department}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    margin: 10,
    backgroundColor: '#1eb5f1',
    borderRadius: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
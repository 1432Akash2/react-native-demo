
import React from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function HomeScreen() {

  // Patient data
  const patients = [
    { id: '1', name: 'Akash', age: 24, mobile: '9876543210' },
    { id: '2', name: 'Rahul', age: 30, mobile: '9876543211' },
    { id: '3', name: 'Priya', age: 28, mobile: '9876543212' },
    { id: '4', name: 'Ravi', age: 35, mobile: '9876543213' },
    { id: '5', name: 'Sita', age: 40, mobile: '9876543214' },
    { id: '6', name: 'Kiran', age: 26, mobile: '9876543215' },
    { id: '7', name: 'Anil', age: 32, mobile: '9876543216' },
    { id: '8', name: 'Meena', age: 29, mobile: '9876543217' },
    { id: '9', name: 'Priya', age: 18, mobile: '9876543210' },
    { id: '10', name: 'Rravi', age: 25, mobile: '9876543210' },
    { id: '11', name: 'Ssita', age: 30, mobile: '9876543210' },
    { id: '12', name: 'Kkiran', age: 16, mobile: '9876543210' },
    { id: '13', name: 'Aanil', age: 22, mobile: '9876543210' },
    { id: '14', name: 'Mmeena', age: 19, mobile: '9876543218' },
  ];

  return (

    <View style={styles.container}>

      <FlatList

        // Patient data
        data={patients}

        // Unique ID for each patient
        keyExtractor={(item) => item.id}

        // Heading
        ListHeaderComponent={
          <Text style={styles.title}>
            Patient Management
          </Text>
        }

        // Message when no patients are available
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No patients found!
          </Text>
        }

        // Display two cards in each row
        numColumns={2}

        // Space between columns
        columnWrapperStyle={styles.row}

        // Display each patient
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.patientName}>
              {item.name}
            </Text>

            <Text style={styles.details}>
              Age: {item.age}
            </Text>

            <Text style={styles.details}>
              Mobile: {item.mobile}
            </Text>

          </View>

        )}

        showsVerticalScrollIndicator={false}

      />

    </View>

  );
}

// Styles
const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff',
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  card: {
    flex: 1,
    backgroundColor: '#e6f2ff',
    padding: 15,
    borderRadius: 10,
    minHeight: 120,
    justifyContent: 'center',
    marginHorizontal: 5,
  },

  patientName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  details: {
    fontSize: 14,
    marginBottom: 5,
  },

  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 30,
  },

});

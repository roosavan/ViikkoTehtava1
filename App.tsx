import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [age, setAge] = useState<string>("")
  const ageAsNumber: number = !isNaN(Number(age)) === true ? Number(age) : 0
  const lowerBPM: number = (220 - ageAsNumber) * 0.65
  const upperBPM: number = (220 - ageAsNumber) * 0.85
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Heart Rate Calculator</Text>
      <TextInput
        placeholder='Enter age'
        keyboardType='number-pad'
        value={age}
        onChangeText={setAge}
      />
      <Text>{ageAsNumber > 0 ? lowerBPM.toFixed(2) : 0} BPM</Text>
      <Text>{ageAsNumber > 0 ? upperBPM.toFixed(2) : 0} BPM</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 8
  },
  header: {
    fontSize: 20,
    marginTop: 32
  }
});

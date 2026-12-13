import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const FOODS = [
  { id: '1', name: 'Adobo' },
  { id: '2', name: 'Sinigang' },
  { id: '3', name: 'Lechon' },
  { id: '4', name: 'Halo-halo' },
  { id: '5', name: 'Pancit' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const bg = darkMode ? '#121212' : '#ffffff';
  const textColor = darkMode ? '#ffffff' : '#222222';
  const inputBg = darkMode ? '#1e1e1e' : '#ffffff';
  const borderColor = darkMode ? '#444444' : '#cccccc';

  const header = (
    <View style={styles.content}>
      <Text style={[styles.title, { color: textColor }]}>Input Lab</Text>

      {/* Step 1: TextInput + state */}
      <Text style={[styles.label, { color: textColor }]}>Your name</Text>
      <TextInput
        style={[styles.input, { backgroundColor: inputBg, color: textColor, borderColor }]}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        placeholderTextColor="#888888"
      />
      <Text style={[styles.hello, { color: textColor }]}>Hello, {name}!</Text>

      {/* Step 2: TextInput props */}
      <Text style={[styles.label, { color: textColor }]}>Age (numeric keyboard)</Text>
      <TextInput
        style={[styles.input, { backgroundColor: inputBg, color: textColor, borderColor }]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor="#888888"
        keyboardType="numeric"
      />

      {/* Step 3: Counter with Button */}
      <Text style={[styles.label, { color: textColor }]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Text style={[styles.count, { color: textColor }]}>{count}</Text>
        <Button title="+" onPress={() => setCount(count + 1)} />
      </View>

      {/* Step 4: Pressable with pressed style */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? '#e67e22' : '#333333' },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* Step 5: Switch */}
      <View style={styles.switchRow}>
        <Text style={{ color: textColor, fontSize: 16 }}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* Step 6: Alert */}
      <Button
        title="SHOW ALERT"
        onPress={() => Alert.alert('Hello!', 'You pressed the alert button.', [{ text: 'OK' }])}
      />

      <Text style={[styles.label, styles.foodsTitle, { color: textColor }]}>Favorite Foods</Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
        <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />

        {/* Step 7: FlatList */}
        <FlatList
          data={FOODS}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={header}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item, index }) => (
            <View style={[styles.foodItem, { backgroundColor: darkMode ? '#1e1e1e' : '#f2f2f2' }]}>
              <Text style={{ color: textColor, fontSize: 15 }}>
                {index + 1}. {item.name}
              </Text>
            </View>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20, paddingBottom: 0 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 14, marginTop: 12, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
  },
  hello: { fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  count: { fontSize: 28, fontWeight: 'bold' },
  pressable: {
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 14,
  },
  pressableText: { color: '#ffffff', fontWeight: 'bold' },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 14,
  },
  foodsTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 24 },
  foodItem: {
    padding: 12,
    borderRadius: 6,
    marginHorizontal: 20,
    marginBottom: 8,
  },
});
import React, {useState} from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CreateEvent({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  async function save() {
    if (!title.trim()) {
      Alert.alert('Validación','El título es obligatorio');
      return;
    }
    const id = Date.now().toString();
    const newEvent = { id, title, description, date, attendees: [] };
    try {
      const raw = await AsyncStorage.getItem('@events');
      const list = raw ? JSON.parse(raw) : [];
      list.push(newEvent);
      await AsyncStorage.setItem('@events', JSON.stringify(list));
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error','No se pudo guardar el evento');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Reunión de barrio" />
      <Text style={styles.label}>Descripción</Text>
      <TextInput style={[styles.input, {height:80}]} value={description} onChangeText={setDescription} multiline />
      <Text style={styles.label}>Fecha / Hora</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="2025-12-31 18:00" />
      <Button title="Guardar evento" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16 },
  label:{ marginTop:12, fontWeight:'600' },
  input:{ borderWidth:1, borderColor:'#ccc', borderRadius:8, padding:8, marginTop:6 }
});

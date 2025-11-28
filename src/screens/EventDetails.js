import React, {useState, useEffect} from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EventDetails({ route, navigation }) {
  const { event } = route.params;
  const [localEvent, setLocalEvent] = useState(event);

  useEffect(() => {
    // keep localEvent current if changes happen elsewhere
    setLocalEvent(event);
  }, [event]);

  async function join() {
    try {
      const raw = await AsyncStorage.getItem('@events');
      const list = raw ? JSON.parse(raw) : [];
      const idx = list.findIndex(e => e.id === localEvent.id);
      if (idx === -1) { Alert.alert('No encontrado'); return; }
      // simplistic: add a dummy attendee id 'anon'
      list[idx].attendees = list[idx].attendees || [];
      list[idx].attendees.push({ id: Date.now().toString(), name: 'Usuario' });
      await AsyncStorage.setItem('@events', JSON.stringify(list));
      setLocalEvent(list[idx]);
      Alert.alert('Confirmado','Te has unido al evento');
    } catch (e) {
      Alert.alert('Error','No fue posible unirse');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{localEvent.title}</Text>
      <Text style={styles.date}>{localEvent.date}</Text>
      <Text style={styles.desc}>{localEvent.description}</Text>
      <Text style={styles.att}>Asistentes: { (localEvent.attendees || []).length }</Text>
      <Button title="Unirme" onPress={join} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16 },
  title:{ fontSize:22, fontWeight:'700' },
  date:{ color:'#666', marginTop:6 },
  desc:{ marginTop:12 },
  att:{ marginTop:12, fontWeight:'600' }
});

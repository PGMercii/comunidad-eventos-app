import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EventCard from '../components/EventCard';

export default function Home({ navigation }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadEvents();
    });
    loadEvents();
    return unsubscribe;
  }, [navigation]);

  async function loadEvents() {
    try {
      const raw = await AsyncStorage.getItem('@events');
      const list = raw ? JSON.parse(raw) : [];
      // order by date if exists
      list.sort((a,b) => (a.date || '').localeCompare(b.date || ''));
      setEvents(list);
    } catch (e) {
      console.warn('Error cargando eventos', e);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Eventos de la comunidad</Text>
        <Button title="Crear" onPress={() => navigation.navigate('CreateEvent')} />
      </View>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <TouchableOpacity onPress={() => navigation.navigate('EventDetails', { event: item })}>
            <EventCard event={item} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No hay eventos. Crea uno.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16 },
  header:{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:12 },
  title:{ fontSize:20, fontWeight:'700' },
  empty:{ marginTop:20, textAlign:'center', color:'#666' }
});

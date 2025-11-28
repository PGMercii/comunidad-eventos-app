import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EventCard({ event }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.date}>{event.date}</Text>
      <Text numberOfLines={2} style={styles.desc}>{event.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{ padding:12, borderWidth:1, borderColor:'#e1e1e1', borderRadius:8, marginBottom:8 },
  title:{ fontWeight:'700' },
  date:{ color:'#666', marginTop:4 },
  desc:{ marginTop:6, color:'#333' }
});

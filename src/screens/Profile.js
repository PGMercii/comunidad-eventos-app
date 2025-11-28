import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Profile(){
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text>Aquí podrás mostrar información del usuario.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16 },
  title:{ fontSize:20, fontWeight:'700' }
});

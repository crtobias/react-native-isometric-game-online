import React from 'react';
import { View, StyleSheet } from 'react-native';
import Navbar from './Navbar';




export default function Layout({ children }) {
  return (
  <View style={styles.container}>
    <Navbar></Navbar>
    {children}
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 0,
    backgroundColor: '#F5E7C5',
  },
});

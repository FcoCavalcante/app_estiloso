import React from "react";
import { ScrollView, View, Text, Image, StyleSheet, Button } from "react-native";

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image 
        source={require('../assets/img/vatican.png')} 
        style={styles.logo} 
        resizeMode="contain"
      />
      <Text style={styles.title}>App Teste sobre os Santos</Text>
      <Text style={styles.description}>
        Conheça um pouco sobre alguns santos importantes na história da Igreja.
      </Text>
      <Button 
        title="Saiba mais" 
        onPress={() => navigation.navigate('About')} 
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexGrow: 1,
    backgroundColor: '#fefefe',
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e3799',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#576574',
    marginBottom: 20,
    textAlign: 'center',
  },
});

export default HomeScreen;
import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {

  return (
    <LinearGradient
              style={styles.background}
              colors={['#1d2442ff', '#121626']}
            >
        <SafeAreaView style={styles.container}>
          <Image style={styles.icon} source={require('../../assets/image.jpg')} />
          <Text style={styles.title}>   
              A book is a dream that you hold in your hand.
            </Text>
          <TouchableOpacity style={styles.nextButton} onPress={() => {
                navigation.navigate('Home');
              }}>
                <Image style={styles.imageButton} source={require('../../assets/start.png')} />
                <Text style={styles.textButton}>Get Started</Text>
          </TouchableOpacity>
      </SafeAreaView>
      </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#1C1C24',
    
  },
  container: {
    flex: 1,
    marginTop: -20,
    alignItems: 'center'
  },
  title: {
    fontSize: 32,
    color: '#90d3d4ff',
    fontWeight: 900,
    textAlign: 'center',
    marginTop: 60,
    paddingHorizontal: 20,
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom: 80,
    gap: 10,
    alignItems: 'center',
  },
  imageButton: {
    height: 80,
    width: 80,
  },
  icon: {
    marginTop: '100',
    height: 200,
    width: 300,
    borderRadius: 30,
  },
  textButton: {
    color: '#e1a409ff',
    fontSize: 22,
  }
});

export default WelcomeScreen;
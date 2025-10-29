import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';

const AboutScreen = ({ navigation }) => {
  return (
    <LinearGradient colors={['#1d2442ff', '#121626']} style={styles.background}>
      <Header navigation={navigation} title="About" />

      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>BookTracker</Text>
          <Text style={styles.text}>
            This app will help you track your reading progress.
            Add books, mark pages read each day, set a status (Planned, Reading, Read),
            and add them to your favorites.
          </Text>
          <Text style={styles.text}>
            All data is saved locally on your device. 
            No internet connection required.
          </Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF7B00',
    textAlign: 'center',
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    color: '#ccc',
    lineHeight: 24,
    marginBottom: 16,
  },
  version: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default AboutScreen;
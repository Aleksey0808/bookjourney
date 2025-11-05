import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const SettingsScreen = ({ navigation }) => {

  const handleTermsPress = () => {
      Linking.openURL('https://coinpeak.click/neptunelegendslibrary-policy'); 
    };

  return (
    <LinearGradient 
      colors={['#1d2442ff', '#121626']}
      style={styles.background}>
      <Header navigation={navigation} title="Settings" />
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <TouchableOpacity style={styles.policy} onPress={handleTermsPress}>
            <Text style={styles.textLink}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>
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
  },
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  policy: {
    marginTop: 100,
    backgroundColor: '#1874acff',
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 30,
  },
  textLink: {
    color: '#FFFDE7',
    fontSize: 22,
  },
});

export default SettingsScreen;
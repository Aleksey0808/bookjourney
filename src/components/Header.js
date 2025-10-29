
import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';

const Header = ({ navigation, title }) => {

  return (
    <View style={styles.container}>
        <TouchableOpacity  
          style={styles.backButton}
          onPress={() => {
            navigation.goBack();
          }}>
            <Entypo name="arrow-bold-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>{title}</Text>
        <View style={{padding: 20,}}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    // width: '80%',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginTop: 40,
    marginBottom: -60,
  },
  backButton: {
    padding: 5,
    zIndex: 999,
  },
  headerText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
});

export default Header;

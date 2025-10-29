
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  ActivityIndicator
} from 'react-native';
// import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';
import LinearGradient from 'react-native-linear-gradient';

const PreviewScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);
  
  // async function updatetext() {
  //   const res = await Updates.checkForUpdateAsync();
  //   if (res.isAvailable) {
  //     await Updates.fetchUpdateAsync();
  //     await Updates.reloadAsync();
  //   }
  // }

  // useEffect(() => {
  //   updatetext();
  // }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
        <LinearGradient
          style={styles.backgroundImg}
          colors={['#1d2442ff', '#121626']}
        >
          <Image style={styles.icon} source={require('../../assets/image2.jpg')} />
            <View style={styles.progressContainer}>
              <Progress.Bar
                progress={progress}
                width={140}
                height={10}
                color="#1404f3ff"
                unfilledColor="#000"
                borderWidth={1}
                borderColor="#fff"
                borderRadius={10}
                animated={true}
              />
            </View>
          </LinearGradient>
    );
  };
  
  export default PreviewScreen;
  
  const styles = StyleSheet.create({
    backgroundImg: { 
      flex: 1, 
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    progressContainer: { 
      alignItems: 'center', 
      marginBottom: 80, 
      marginRight: 20 
    },
    icon: {
      height: 120,
      width: 120,
      borderRadius: 30,
      marginBottom: 300,
    }
  });
  
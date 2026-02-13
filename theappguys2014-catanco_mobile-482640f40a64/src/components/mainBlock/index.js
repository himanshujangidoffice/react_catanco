import React, { useEffect } from 'react';
import { View, SafeAreaView, StatusBar, Platform } from 'react-native';
import Styles from './Styles';

const MainBlock = ({ children,style, useSafeArea=true, statusBarColor = '#ffffff', statusBarStyle = 'dark-content',statusBarStyleAndroid='dark-content' }) => {

  useEffect(() => {
    if (Platform.OS === 'ios') {
      StatusBar.setBarStyle(statusBarStyle); 
    } else {
      StatusBar.setBackgroundColor(statusBarColor);
      StatusBar.setBarStyle(statusBarStyleAndroid); 
    }
  }, [statusBarColor, statusBarStyle]);

  return (
    <>
      {useSafeArea ? (
        <SafeAreaView style={[Styles.mainContainer,style]}>
          {children}
        </SafeAreaView>
      ) : (
        <View style={[Styles.mainContainer,style]}>
          {children}
        </View>
      )}
    </>
  );
};

export {MainBlock};

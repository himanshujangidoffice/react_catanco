import {View, Text, ActivityIndicator} from 'react-native';
import React from 'react';
import styles from './Styles';

const AppTopLoader = ({size, color, isLoading}) => {
  return (
    isLoading && (
      <View style={styles.container}>
        <ActivityIndicator color={color} size={size} />
      </View>
    )
  );
};

export default AppTopLoader;

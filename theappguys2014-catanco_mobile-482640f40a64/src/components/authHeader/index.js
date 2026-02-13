import {View, TouchableOpacity} from 'react-native';
import React from 'react';
import styles from './Styles';
import {useNavigation} from '@react-navigation/native';
import {svgIcon} from '../../assets/fonts/images/svgs';
import { Text } from '../customText';

const AuthHeader = ({title, backBtn = true}) => {
  const navigation = useNavigation();

  return (
    <View style={styles.mainContainer}>
      {backBtn && (
        <TouchableOpacity
          style={styles.back}
          onPress={() => navigation.goBack()}>
          {svgIcon.backBlack}
        </TouchableOpacity>
      )}
      <View style={styles.title}>
        <Text style={styles.titleText}>{title}</Text>
      </View>
      <View />
    </View>
  );
};

export {AuthHeader};

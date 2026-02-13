import {TouchableOpacity, View} from 'react-native';
import React from 'react';
import styles from './Styles';
import { Text } from '../customText';

const MainButton = ({
  style,
  icon = null,
  textStyle,
  onPress,
  title,
  disable = false,
}) => {
  return (
    <TouchableOpacity
      disabled={disable}
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.btnContainer(disable), style]}>
      {icon != null && icon}
      <Text style={[styles.text(icon), textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export {MainButton};

import {TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Text} from '../customText';
import {svgImage} from '../../assets/images/svgs';
import Styles from './Styles';

const CustomHeader = ({
  title,
  leftIcon,
  rightIcon,
  pressRightIcon,
  pressLeftIcon,
  titleStyle,
}) => {
  return (
    <View style={Styles.container}>
      <TouchableOpacity onPress={pressLeftIcon}>{leftIcon}</TouchableOpacity>
      <Text style={[Styles.title, titleStyle]}>{title}</Text>
      <TouchableOpacity onPress={pressRightIcon}>{rightIcon}</TouchableOpacity>
    </View>
  );
};

export default CustomHeader;

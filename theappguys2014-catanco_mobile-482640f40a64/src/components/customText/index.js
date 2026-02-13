import {Text} from 'react-native';
import React from 'react';

const CustomText = ({children, style, onPress, ...rest}) => {
  return (
    <Text onPress={onPress} style={style} {...rest}>
      {children}
    </Text>
  );
};

export {CustomText as Text};

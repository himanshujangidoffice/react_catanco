import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import {colors} from '../../shared/theme/Colors';
import {size} from '../../shared/theme/Sizes';
import {svgIcon} from '../../assets/fonts/images/svgs';

const Input = ({
  placeholder,
  value,
  onChangeText,
  editable,
  errorMessage,
  touched,
  maxLength,
  multiline,
  secureTextEntry,
  onEndEditing,
  onSubmitEditing,
  keyboardType,
  autoCapitalize,
  rightIcon,
  inputStyle,
  icon,
  textAlignVertical,
  inputContainerStyle,
  rightIconPress,
  label,
}) => {
  const [showPass, setShowPass] = useState(secureTextEntry);
  const [focused, setFocused] = useState(false);

  return (
    <>
      <View
        style={[
          styles.inputContainerView(touched && errorMessage, focused),
          inputContainerStyle,
        ]}>
        {label && (
          <Text style={styles.labelStyle}>
            {label}
            {svgIcon.mandatory}
          </Text>
        )}
        <TextInput
          value={value}
          editable={editable}
          onChangeText={onChangeText}
          style={[styles.inputContainerStyle(rightIcon), inputStyle]}
          maxLength={maxLength}
          placeholder={placeholder}
          multiline={multiline}
          secureTextEntry={showPass}
          onEndEditing={onEndEditing}
          onSubmitEditing={onSubmitEditing}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          textAlignVertical={textAlignVertical}
        />
        {rightIcon && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setShowPass(!showPass)}>
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      {touched && errorMessage && (
        <Text style={styles.errorTxtStyle}>{errorMessage}</Text>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  inputContainerView: (isError, focused) => ({
    width: '100%',
    borderWidth: 1,
    height: 45,
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    marginTop: 22,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    borderColor: isError ? 'red' : focused ? colors.textGray : colors.darkGray,
    backgroundColor: colors.lightGray,
    alignSelf: 'center',
  }),

  inputContainerStyle: (rightIcon, focused) => ({
    height: '100%',
    color: 'black',
    width: rightIcon ? '90%' : '100%',
    fontSize: 14,
  }),
  labelStyle: {
    fontSize: size.xsmall,
    color: colors.black,
    position: 'absolute',
    top: -25,
  },
  errorTxtStyle: {
    marginVertical: 5,
    color: 'red',
    alignSelf: 'flex-start',
  },
});

export {Input};

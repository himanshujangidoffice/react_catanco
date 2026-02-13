import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Animated} from 'react-native';
import {WP} from '../../shared/theme/Responsive';
import {colors} from '../../shared/theme/Colors';
import {isAndroid} from '../../shared/helper/functions';

const Snackbar = ({message, type = 'info', isVisible, onClose}) => {
  const translateY = new Animated.Value(-100); // Start position off-screen

  useEffect(() => {
    if (isVisible) {
      // Slide in
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();

      // Auto-close after 3 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose, translateY]);

  if (!isVisible) return null;

  // Background color based on type
  const backgroundColor =
    type === 'error'
      ? colors.appPink
      : type === 'success'
      ? colors.appGreen
      : colors.appBlue;

  return (
    <Animated.View
      style={[styles.snackbar, {backgroundColor, transform: [{translateY}]}]}>
      <Text style={styles.snackbarText}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  snackbar: {
    position: 'absolute',
    top: 0,
    paddingVertical: isAndroid() ? 30 : 50,
    paddingHorizontal: 15,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignItems: 'center',
    zIndex: 1000,
    width: WP(100),
  },
  snackbarText: {
    marginTop:10,
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
  },
});

export default Snackbar;

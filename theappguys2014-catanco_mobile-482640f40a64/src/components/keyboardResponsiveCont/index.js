import React, {useRef, useEffect, useState} from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {HP} from '../../shared/theme/Responsive';

const KeyboardResponsiveContainer = ({
  children,
  style,
  defaultMargin = 0,
  keyboardMargin = 0,
  showScrollBar = false,
}) => {
  const isKeyboardVisible = useRef(false);
  const [containerMarginTop, setContainerMarginTop] = useState(
    HP(defaultMargin),
  );

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        if (!isKeyboardVisible.current) {
          isKeyboardVisible.current = true;
          setContainerMarginTop(HP(keyboardMargin));
        }
      },
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        if (isKeyboardVisible.current) {
          isKeyboardVisible.current = false;
          setContainerMarginTop(HP(defaultMargin));
        }
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, [defaultMargin, keyboardMargin]);

  return (
    <KeyboardAvoidingView
      style={[style, {marginTop: containerMarginTop}]} // Use marginTop dynamically
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      // keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 30} // Adjust this offset if needed
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <ScrollView
          contentContainerStyle={styles.scrollViewContainer}
          keyboardShouldPersistTaps="handled" // Keeps keyboard open when tapping on inputs
          showsVerticalScrollIndicator={showScrollBar}
          bounces={false} // Prevent bounce effect on iOS
        >
          {children}
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  scrollViewContainer: {
    flexGrow: 1,
  },
});

export default KeyboardResponsiveContainer;

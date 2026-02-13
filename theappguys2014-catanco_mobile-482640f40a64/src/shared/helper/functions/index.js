import {Platform} from 'react-native';

// Convert timeLeft to minutes and seconds for display
export const formatTime = timeLeft => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  return `${minutes < 10 ? '0' : ''}${minutes}:${
    seconds < 10 ? '0' : ''
  }${seconds}`;
};

export const isAndroid = () => {
  if (Platform.OS == 'android') {
    return true;
  } else {
    return false;
  }
};

export const debounce = (func, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
};

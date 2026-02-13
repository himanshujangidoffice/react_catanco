import {StyleSheet} from 'react-native';
import { HP, WP } from '../../shared/theme/Responsive';

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    height:HP(100),
    width:WP(100),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    position: 'absolute',
    zIndex: 999,
  },
});

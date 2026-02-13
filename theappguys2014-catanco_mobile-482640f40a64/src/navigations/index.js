import {NavigationContainer} from '@react-navigation/native';
import Splash from '../screens/splash';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import WalkThrough from '../screens/walkThrough';
import {Routes} from '../shared/routes';
import GetStarted from '../screens/getStarted';
import AuthStack from './authStack';
import Home from '../screens/home';

const Stack = createNativeStackNavigator();

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name={Routes.Splash} component={Splash} />
        <Stack.Screen name={Routes.WalkThrough} component={WalkThrough} />
        <Stack.Screen name={Routes.GetStarted} component={GetStarted} />
        <Stack.Screen name={Routes.Home} component={Home} />
        <Stack.Screen name={Routes.AuthStack} component={AuthStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default AppNavigation;

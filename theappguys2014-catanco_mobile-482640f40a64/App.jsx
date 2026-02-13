import React from 'react';
import AppNavigation from './src/navigations';
import SnackbarProvider from './src/components/snackBar/SnackbarProvider';
import {store} from './src/redux/store';
import {Provider} from 'react-redux';

const App = () => {
  return (
    <Provider store={store}>
      <SnackbarProvider>
        <AppNavigation />
      </SnackbarProvider>
    </Provider>
  );
};

export default App;

import React, { createContext, useContext, useState, useCallback } from 'react';
import Snackbar from './Snackbar';

const SnackbarContext = createContext();

export const useSnackbar = () => useContext(SnackbarContext);

const SnackbarProvider = ({ children }) => {
  const [snackbar, setSnackbar] = useState({
    isVisible: false,
    message: '',
    type: 'info',
  });

  const showSnackbar = useCallback((message, type = 'info') => {
    setSnackbar({ isVisible: true, message, type });
  }, []);

  const hideSnackbar = () => {
    setSnackbar(prev => ({ ...prev, isVisible: false }));
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <Snackbar
        message={snackbar.message}
        type={snackbar.type}
        isVisible={snackbar.isVisible}
        onClose={hideSnackbar}
      />
    </SnackbarContext.Provider>
  );
};

export default SnackbarProvider;

import { useState } from 'react';
import type { ReactNode } from 'react';
import { AlertContext } from './AlertContext';
import type { AlertContextType } from './AlertContext';

interface AlertState {
  show: boolean;
  text: string;
  type: string;
}

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    text: '',
    type: 'danger',
  });

  const showAlert = (text: string, type: string = 'danger') => {
    setAlert({ show: true, text, type });
  };

  const hideAlert = () => {
    setAlert({ show: false, text: '', type: 'danger' });
  };

  const value: AlertContextType = { alert, showAlert, hideAlert };

  return (
    <AlertContext.Provider value={value}>{children}</AlertContext.Provider>
  );
};

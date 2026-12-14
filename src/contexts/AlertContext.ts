import { createContext } from 'react';

interface AlertState {
  show: boolean;
  text: string;
  type: string;
}

export interface AlertContextType {
  alert: AlertState;
  showAlert: (text: string, type?: string) => void;
  hideAlert: () => void;
}

export const AlertContext = createContext<AlertContextType | undefined>(
  undefined,
);

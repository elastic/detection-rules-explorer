import {
  FunctionComponent,
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { getTheme, enableTheme } from '../lib/theme';

/**
 * React context for storing theme-related data and callbacks.
 * `colorMode` is `light` or `dark` and will be consumed by
 * various downstream components, including `EuiProvider`.
 */
export const GlobalProvider = createContext<{
  colorMode?: string;
  setColorMode?: (_value: string) => void;
}>({});

interface ThemeProps {
  children: ReactNode;
}

export const Theme: FunctionComponent<ThemeProps> = ({ children }) => {
  const [colorMode, setColorMode] = useState('light');

  // Read local storage after hydration so the first render matches the export.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setColorMode(getTheme());
  }, []);

  // enable the correct theme when colorMode changes
  useEffect(() => enableTheme(colorMode), [colorMode]);

  return (
    <GlobalProvider.Provider value={{ colorMode, setColorMode }}>
      {children}
    </GlobalProvider.Provider>
  );
};

export const useTheme = () => {
  return useContext(GlobalProvider);
};

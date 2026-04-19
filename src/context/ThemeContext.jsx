import React, { createContext, useState, useContext } from 'react';


export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);
  const [compact, setCompact] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [monthlyReport, setMonthlyReport] = useState(false);
  const [savePrefs, setSavePrefs] = useState(true);
  const [fontSize, setFontSize] = useState('normal');

  const toggleDark = () => setDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{
      dark,
      toggleDark,
      compact,
      setCompact,
      notifications,
      setNotifications,
      monthlyReport,
      setMonthlyReport,
      savePrefs,
      setSavePrefs,
      fontSize,
      setFontSize,
    }}>
      <div data-dark={dark} style={{ minHeight: '100vh', background: 'var(--bg)' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
}

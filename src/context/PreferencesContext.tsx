import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface Currency {
    code: string;
    symbol: string;
    name: string;
}

export const CURRENCIES: Currency[] = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
];

interface PreferencesContextType {
    currency: Currency;
    setCurrency: (currency: Currency) => void;
    isDarkMode: boolean;
    setIsDarkMode: (isDark: boolean) => void;
    userName: string;
    setUserName: (name: string) => void;
    theme: {
        primary: string;
        primaryLight: string;
        background: string;
        surface: string;
        text: string;
        textSecondary: string;
        textTertiary: string;
        success: string;
        successLight: string;
        error: string;
        errorLight: string;
        divider: string;
        danger: string;
    };
}

const LIGHT_THEME = {
    primary: '#6366f1',
    primaryLight: '#e0e7ff',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    textSecondary: '#64748b',
    textTertiary: '#94a3b8',
    success: '#10b981',
    successLight: '#d1fae5',
    error: '#ef4444',
    errorLight: '#fee2e2',
    divider: '#f1f5f9',
    danger: '#ef4444',
};

const DARK_THEME = {
    primary: '#818cf8',
    primaryLight: '#312e81',
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    textTertiary: '#64748b',
    success: '#34d399',
    successLight: '#064e3b',
    error: '#f87171',
    errorLight: '#450a0a',
    divider: '#334155',
    danger: '#f87171',
};

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined);

export const PreferencesProvider = ({ children }: { children: ReactNode }) => {
    const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]); // Default to USD
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [userName, setUserName] = useState('John Doe');

    const theme = isDarkMode ? DARK_THEME : LIGHT_THEME;

    return (
        <PreferencesContext.Provider
            value={{
                currency,
                setCurrency,
                isDarkMode,
                setIsDarkMode,
                userName,
                setUserName,
                theme,
            }}
        >
            {children}
        </PreferencesContext.Provider>
    );
};

export const usePreferences = () => {
    const context = useContext(PreferencesContext);
    if (context === undefined) {
        throw new Error('usePreferences must be used within a PreferencesProvider');
    }
    return context;
};

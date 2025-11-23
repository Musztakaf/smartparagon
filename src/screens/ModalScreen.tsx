import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { usePreferences } from '../context/PreferencesContext';

export default function ModalScreen() {
    const { theme, isDarkMode } = usePreferences();

    return (
        <View style={[styles.screenContainer, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
            <View style={[styles.placeholderIconContainer, { backgroundColor: theme.primaryLight }]}>
                <Feather name="camera" size={48} color={theme.primary} />
            </View>
            <Text style={[styles.screenTitle, { color: theme.text }]}>Scanner Active</Text>
            <Text style={[styles.screenSubtitle, { color: theme.textSecondary }]}>Point camera at receipt to scan</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderIconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    screenTitle: {
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 8,
    },
    screenSubtitle: {
        fontSize: 16,
        fontWeight: '500',
    },
});

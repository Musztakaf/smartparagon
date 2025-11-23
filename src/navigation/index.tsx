import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { PreferencesProvider, usePreferences } from '../context/PreferencesContext';
import ExploreScreen from '../screens/ExploreScreen';
import HomeScreen from '../screens/HomeScreen';
import ModalScreen from '../screens/ModalScreen';
import ReceiptDetailScreen from '../screens/ReceiptDetailScreen';

// --- Custom Tab Icon Component (with Animation) ---
interface TabIconProps {
    focused: boolean;
    icon: any;
    label: string;
}

const TabIcon = ({ focused, icon, label }: TabIconProps) => {
    const { theme } = usePreferences();
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const opacityAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: focused ? 1.1 : 1,
                useNativeDriver: true,
                friction: 5,
            }),
            Animated.timing(opacityAnim, {
                toValue: focused ? 1 : 0.8,
                duration: 200,
                useNativeDriver: true,
            })
        ]).start();
    }, [focused]);

    return (
        <>
            <Animated.View style={{
                alignItems: 'center',
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim
            }}>
                <Feather
                    name={icon}
                    size={26}
                    color={focused ? theme.primary : theme.textTertiary}
                />
            </Animated.View>
            <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                style={[
                    styles.tabLabel,
                    { color: focused ? theme.primary : theme.textTertiary, fontWeight: focused ? '700' : '500' }
                ]}
            >
                {label}
            </Text>
        </>
    );
};

// --- The Floating "SCAN" Button ---
interface FloatingScanButtonProps {
    children?: React.ReactNode;
    onPress?: (e?: any) => void;
}

const FloatingScanButton = ({ children, onPress }: FloatingScanButtonProps) => {
    const { theme } = usePreferences();
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.9,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
        onPress?.();
    };

    return (
        <TouchableOpacity
            activeOpacity={1}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={styles.floatingButtonContainer}
        >
            <Animated.View style={[
                styles.floatingButtonCircle,
                {
                    transform: [{ scale: scaleAnim }],
                    backgroundColor: theme.primary,
                    shadowColor: theme.primary,
                    borderColor: theme.background
                }
            ]}>
                {children}
            </Animated.View>
        </TouchableOpacity>
    );
};

const HomeStack = createNativeStackNavigator();
const HomeStackNavigator = () => (
    <HomeStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_bottom' }}>
        <HomeStack.Screen name="HomeFeed" component={HomeScreen} />
        <HomeStack.Screen name="ReceiptDetail" component={ReceiptDetailScreen} />
    </HomeStack.Navigator>
);

const Tab = createBottomTabNavigator();

const Navigation = () => {
    const { theme, isDarkMode } = usePreferences();
    const insets = useSafeAreaInsets();
    const NAV_HEIGHT = 70 + insets.bottom;

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    maxWidth: '100%',
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: theme.surface,
                    height: NAV_HEIGHT,
                    borderTopWidth: 0,
                    paddingTop: 10,
                    // Enhanced shadow in dark mode
                    shadowColor: isDarkMode ? '#fff' : '#000',
                    shadowOffset: { width: 0, height: -4 },
                    shadowOpacity: isDarkMode ? 0.15 : 0.05,
                    shadowRadius: isDarkMode ? 15 : 10,
                    elevation: isDarkMode ? 15 : 10,
                }
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeStackNavigator}
                options={{
                    tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon focused={focused} icon="home" label="HOME" />,
                }}
            />

            <Tab.Screen
                name="Scan"
                component={ModalScreen}
                options={{
                    tabBarIcon: () => (
                        <Feather name="camera" size={35} color="#fff" />
                    ),
                    tabBarButton: (props: any) => <FloatingScanButton {...props} />
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ExploreScreen}
                options={{
                    tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon focused={focused} icon="user" label="PROFILE" />,
                }}
            />
        </Tab.Navigator>
    );
};

export default function RootNavigator() {
    return (
        <PreferencesProvider>
            <SafeAreaProvider>
                <NavigationContainer>
                    <Navigation />
                </NavigationContainer>
            </SafeAreaProvider>
        </PreferencesProvider>
    );
}

const styles = StyleSheet.create({
    tabLabel: {
        fontSize: 10,
        marginTop: 4,
        letterSpacing: 0.5,
    },

    floatingButtonContainer: {
        top: -40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    floatingButtonCircle: {
        width: 72,
        height: 72,
        borderRadius: 36,
        justifyContent: 'center',
        alignItems: 'center',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 4,
    },
});

import React, { useRef, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Animated, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, User, ScanLine } from 'lucide-react-native';

// --- Theme Configuration ---
const THEME = {
    primary: '#6366f1',    // Vibrant Indigo/Purple
    secondary: '#818cf8',  // Lighter purple for gradients/accents
    background: '#f8fafc', // Clean off-white background
    surface: '#ffffff',    // Pure white surface
    text: '#1e293b',       // Dark slate for text
    muted: '#94a3b8',      // Muted gray for inactive tabs
};

// --- Screen Components ---
const PlaceholderScreen = ({ title, icon: Icon }) => (
    <View style={styles.screenContainer}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.placeholderIconContainer}>
            <Icon size={48} color={THEME.primary} strokeWidth={1.5} />
        </View>
        <Text style={styles.screenTitle}>{title}</Text>
        <Text style={styles.screenSubtitle}>Start editing to see magic happen</Text>
    </View>
);

const HomeScreen = () => <PlaceholderScreen title="Home Feed" icon={Home} />;
const ScanScreen = () => <PlaceholderScreen title="Scanner Active" icon={ScanLine} />;
const ProfileScreen = () => <PlaceholderScreen title="My Profile" icon={User} />;

// --- Custom Tab Icon Component (with Animation) ---
const TabIcon = ({ focused, icon: Icon, label }) => {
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
        <Animated.View style={{
            alignItems: 'center',
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim
        }}>
            <Icon
                size={24}
                color={focused ? THEME.primary : THEME.muted}
                strokeWidth={focused ? 2.5 : 2}
            />
            <Text style={[
                styles.tabLabel,
                { color: focused ? THEME.primary : THEME.muted, fontWeight: focused ? '700' : '500' }
            ]}>
                {label}
            </Text>
        </Animated.View>
    );
};

// --- The Floating "SCAN" Button ---
const FloatingScanButton = ({ children, onPress }) => {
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
        onPress(); // Trigger navigation
    };

    return (
        <TouchableOpacity
            activeOpacity={1}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={styles.floatingButtonContainer}
        >
            <Animated.View style={[styles.floatingButtonCircle, { transform: [{ scale: scaleAnim }] }]}>
                {children}
            </Animated.View>
        </TouchableOpacity>
    );
};

const Tab = createBottomTabNavigator();

const Navigation = () => {
    const insets = useSafeAreaInsets();
    const NAV_HEIGHT = 70 + insets.bottom;

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: THEME.surface,
                    height: NAV_HEIGHT,
                    borderTopWidth: 0, // Remove default line
                    elevation: 0,      // Remove default android shadow (we use custom)
                    paddingTop: 10,    // Push icons down slightly
                    ...styles.navShadow // Custom shadow
                }
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Home} label="HOME" />,
                }}
            />

            <Tab.Screen
                name="Scan"
                component={ScanScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <ScanLine size={32} color="#fff" strokeWidth={2.5} />
                    ),
                    tabBarButton: (props) => <FloatingScanButton {...props} />
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={User} label="PROFILE" />,
                }}
            />
        </Tab.Navigator>
    );
};

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Navigation />
            </NavigationContainer>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    // Screen Styles
    screenContainer: {
        flex: 1,
        backgroundColor: THEME.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderIconContainer: {
        width: 100,
        height: 100,
        backgroundColor: '#e0e7ff',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    screenTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: THEME.text,
        marginBottom: 8,
    },
    screenSubtitle: {
        fontSize: 16,
        color: THEME.muted,
    },

    // Tab Styles
    tabLabel: {
        fontSize: 10,
        marginTop: 4,
        letterSpacing: 0.5,
    },

    // Navigation Bar Shadow
    navShadow: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10, // Android
    },

    // Floating Button Styles
    floatingButtonContainer: {
        top: -40, // Push significantly above bar
        justifyContent: 'center',
        alignItems: 'center',
    },
    floatingButtonCircle: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: THEME.primary,
        justifyContent: 'center',
        alignItems: 'center',
        // Glow Effect
        shadowColor: THEME.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 4,
        borderColor: THEME.background, // Matches background to create "cutout" illusion
    },
});
import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CURRENCIES, usePreferences } from '../context/PreferencesContext';

const SettingRow = ({
    icon,
    title,
    description,
    onPress,
    rightElement
}: {
    icon: string;
    title: string;
    description?: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
}) => {
    const { theme } = usePreferences();

    return (
        <TouchableOpacity
            style={styles.settingRow}
            onPress={onPress}
            activeOpacity={onPress ? 0.7 : 1}
        >
            <View style={[styles.settingIcon, { backgroundColor: theme.primaryLight }]}>
                <Feather name={icon as any} size={20} color={theme.primary} />
            </View>
            <View style={styles.settingContent}>
                <Text style={[styles.settingTitle, { color: theme.text }]}>{title}</Text>
                {description && <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>{description}</Text>}
            </View>
            {rightElement}
        </TouchableOpacity>
    );
};

export default function ExploreScreen() {
    const insets = useSafeAreaInsets();
    const {
        currency,
        setCurrency,
        isDarkMode,
        setIsDarkMode,
        userName,
        setUserName,
        theme
    } = usePreferences();

    const [isEditingName, setIsEditingName] = useState(false);
    const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
    const [tempName, setTempName] = useState(userName);

    const handleSaveName = () => {
        setUserName(tempName);
        setIsEditingName(false);
    };

    return (
        <View style={[styles.screenBase, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: theme.background }]}>
                <View>
                    <Text style={[styles.headerTitle, { color: theme.text }]}>Profile</Text>
                    <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>Manage your account settings</Text>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120 }}
            >
                {/* User Card */}
                <View style={[styles.userCard, { backgroundColor: theme.surface }]}>
                    <View style={[styles.avatarCircle, { backgroundColor: theme.primaryLight }]}>
                        <Text style={[styles.avatarText, { color: theme.primary }]}>
                            {userName.split(' ').map(n => n[0]).join('')}
                        </Text>
                    </View>

                    {isEditingName ? (
                        <View style={styles.nameEditContainer}>
                            <TextInput
                                style={[styles.nameInput, { color: theme.text, borderBottomColor: theme.primary }]}
                                value={tempName}
                                onChangeText={setTempName}
                                placeholder="Enter your name"
                                placeholderTextColor={theme.textTertiary}
                                autoFocus
                            />
                            <TouchableOpacity
                                style={[styles.doneButton, { backgroundColor: theme.primary }]}
                                onPress={handleSaveName}
                            >
                                <Text style={styles.doneButtonText}>Done</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity
                            style={styles.nameContainer}
                            onPress={() => {
                                setTempName(userName);
                                setIsEditingName(true);
                            }}
                        >
                            <Text style={[styles.userName, { color: theme.text }]}>{userName}</Text>
                            <Feather name="edit-2" size={16} color={theme.textSecondary} style={{ marginLeft: 8 }} />
                        </TouchableOpacity>
                    )}

                    <Text style={[styles.userEmail, { color: theme.textSecondary }]}>john.doe@example.com</Text>
                </View>

                {/* Settings Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>PREFERENCES</Text>

                    <View style={[styles.settingsCard, { backgroundColor: theme.surface }]}>
                        <SettingRow
                            icon="dollar-sign"
                            title="Currency"
                            description={`${currency.name} (${currency.symbol})`}
                            onPress={() => setShowCurrencyPicker(!showCurrencyPicker)}
                            rightElement={
                                <Feather
                                    name={showCurrencyPicker ? "chevron-up" : "chevron-down"}
                                    size={20}
                                    color={theme.textTertiary}
                                />
                            }
                        />

                        {showCurrencyPicker && (
                            <View style={[styles.currencyPicker, { backgroundColor: isDarkMode ? theme.background : '#fafbfc' }]}>
                                {CURRENCIES.map((curr) => (
                                    <TouchableOpacity
                                        key={curr.code}
                                        style={[
                                            styles.currencyOption,
                                            currency.code === curr.code && { backgroundColor: theme.primaryLight }
                                        ]}
                                        onPress={() => {
                                            setCurrency(curr);
                                            setShowCurrencyPicker(false);
                                        }}
                                    >
                                        <View style={styles.currencyInfo}>
                                            <Text style={[styles.currencySymbol, { color: theme.primary }]}>{curr.symbol}</Text>
                                            <View>
                                                <Text style={[styles.currencyName, { color: theme.text }]}>{curr.name}</Text>
                                                <Text style={[styles.currencyCode, { color: theme.textSecondary }]}>{curr.code}</Text>
                                            </View>
                                        </View>
                                        {currency.code === curr.code && (
                                            <Feather name="check" size={20} color={theme.primary} />
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        <View style={[styles.divider, { backgroundColor: theme.divider }]} />

                        <SettingRow
                            icon="moon"
                            title="Dark Mode"
                            description={isDarkMode ? "Dark theme enabled" : "Light theme enabled"}
                            rightElement={
                                <Switch
                                    value={isDarkMode}
                                    onValueChange={setIsDarkMode}
                                    trackColor={{ false: '#d1d5db', true: theme.primaryLight }}
                                    thumbColor={isDarkMode ? theme.primary : '#f4f3f4'}
                                />
                            }
                        />
                    </View>
                </View>

                {/* Account Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>ACCOUNT</Text>

                    <View style={[styles.settingsCard, { backgroundColor: theme.surface }]}>
                        <SettingRow
                            icon="bell"
                            title="Notifications"
                            description="Manage notification preferences"
                            onPress={() => { }}
                            rightElement={
                                <Feather name="chevron-right" size={20} color={theme.textTertiary} />
                            }
                        />

                        <View style={[styles.divider, { backgroundColor: theme.divider }]} />

                        <SettingRow
                            icon="shield"
                            title="Privacy & Security"
                            description="Control your privacy settings"
                            onPress={() => { }}
                            rightElement={
                                <Feather name="chevron-right" size={20} color={theme.textTertiary} />
                            }
                        />

                        <View style={[styles.divider, { backgroundColor: theme.divider }]} />

                        <SettingRow
                            icon="help-circle"
                            title="Help & Support"
                            description="Get help and support"
                            onPress={() => { }}
                            rightElement={
                                <Feather name="chevron-right" size={20} color={theme.textTertiary} />
                            }
                        />
                    </View>
                </View>

                {/* Danger Zone */}
                <View style={styles.section}>
                    <View style={[styles.settingsCard, { backgroundColor: theme.surface }]}>
                        <SettingRow
                            icon="log-out"
                            title="Sign Out"
                            onPress={() => { }}
                            rightElement={
                                <Feather name="chevron-right" size={20} color={theme.danger} />
                            }
                        />
                    </View>
                </View>

                {/* App Version */}
                <Text style={[styles.versionText, { color: theme.textTertiary }]}>SmartReceipt v1.0.0</Text>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    screenBase: {
        flex: 1,
    },

    // Header
    header: {
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 15,
        fontWeight: '500',
    },

    // User Card
    userCard: {
        marginHorizontal: 24,
        marginBottom: 30,
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    avatarCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '700',
    },
    nameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    userName: {
        fontSize: 24,
        fontWeight: '700',
    },
    nameEditContainer: {
        width: '100%',
        marginBottom: 8,
    },
    nameInput: {
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
        borderBottomWidth: 2,
        paddingVertical: 8,
        marginBottom: 12,
    },
    doneButton: {
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 12,
        alignSelf: 'center',
    },
    doneButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    userEmail: {
        fontSize: 14,
        fontWeight: '500',
    },

    // Sections
    section: {
        marginBottom: 24,
        paddingHorizontal: 24,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 1,
        marginBottom: 12,
    },

    // Settings Card
    settingsCard: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },

    // Setting Row
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    settingIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    settingContent: {
        flex: 1,
    },
    settingTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    settingDescription: {
        fontSize: 13,
        fontWeight: '500',
    },

    divider: {
        height: 1,
        marginLeft: 68,
    },

    // Currency Picker
    currencyPicker: {
        paddingVertical: 8,
    },
    currencyOption: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginHorizontal: 8,
        borderRadius: 12,
    },
    currencyInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    currencySymbol: {
        fontSize: 24,
        fontWeight: '700',
        marginRight: 12,
        width: 32,
        textAlign: 'center',
    },
    currencyName: {
        fontSize: 15,
        fontWeight: '600',
    },
    currencyCode: {
        fontSize: 12,
        marginTop: 2,
    },

    // Footer
    versionText: {
        fontSize: 13,
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 20,
        fontWeight: '500',
    },
});

import React, { useRef, useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Animated,
    StatusBar,
    ScrollView,
    Platform,
    Dimensions,
    Share,
    Alert
} from 'react-native';
import { NavigationContainer, useNavigation, useRoute } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { captureRef } from 'react-native-view-shot'; // REQUIRES: npm install react-native-view-shot
import {
    Home,
    User,
    ScanLine,
    TrendingDown,
    ShoppingBag,
    Coffee,
    Zap,
    Smartphone,
    ArrowRight,
    ArrowLeft,
    Clock,
    MapPin,
    Share2,
    Download,
    HelpCircle,
    MoreHorizontal,
    CheckCircle2
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

// --- Theme Configuration ---
const THEME = {
    primary: '#6366f1',
    primaryLight: '#e0e7ff',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    textSecondary: '#64748b',
    textTertiary: '#94a3b8',
    success: '#10b981',
    successLight: '#d1fae5',
    divider: '#f1f5f9'
};

// --- Data ---
const MOCK_RECEIPTS = [
    {
        id: '1',
        store: 'Starbucks',
        date: 'Oct 24, 2023',
        time: '8:30 AM',
        amount: '12.50',
        icon: Coffee,
        color: '#f97316',
        bg: '#ffedd5',
        location: 'Market St, SF',
        items: [
            { name: 'Pumpkin Spice Latte', desc: 'Grande, Oat milk', qty: 1, price: '6.50' },
            { name: 'Everything Bagel', desc: 'Toasted', qty: 1, price: '3.50' },
            { name: 'Cream Cheese', desc: null, qty: 1, price: '1.00' },
            { name: 'Tip', desc: '15%', qty: null, price: '1.50' },
        ]
    },
    {
        id: '2',
        store: 'Apple Store',
        date: 'Oct 23, 2023',
        time: '4:15 PM',
        amount: '1,299.00',
        icon: Smartphone,
        color: '#3b82f6',
        bg: '#dbeafe',
        location: 'Union Square, SF',
        items: [
            { name: 'iPhone 15 Pro Max', desc: '256GB, Natural Titanium', qty: 1, price: '1,199.00' },
            { name: 'AppleCare+', desc: '2 Years', qty: 1, price: '100.00' },
        ]
    },
    {
        id: '3',
        store: 'Whole Foods',
        date: 'Oct 23, 2023',
        time: '6:45 PM',
        amount: '42.30',
        icon: ShoppingBag,
        color: '#10b981',
        bg: '#d1fae5',
        location: 'Dolores Park, SF',
        items: [
            { name: 'Organic Bananas', desc: '1.2 lb', qty: 1, price: '2.30' },
            { name: 'Sourdough Bread', desc: 'Fresh Baked', qty: 1, price: '6.00' },
            { name: 'Almond Milk', desc: 'Unsweetened', qty: 1, price: '5.00' },
            { name: 'Salmon Fillet', desc: 'Wild Caught', qty: 1, price: '29.00' },
        ]
    },
];

// --- Components ---

const FinancialHeader = () => {
    const viewRef = useRef();

    const handleShare = async () => {
        try {
            // 1. Capture the view
            const uri = await captureRef(viewRef, {
                format: 'png',
                quality: 1, // Best quality
                result: 'tmpfile', // Save to temp file for sharing
            });

            // 2. Native Share Dialog
            await Share.share({
                title: 'My Monthly Spend',
                message: 'Check out my financial summary on SmartParagon!',
                url: Platform.OS === 'ios' ? uri : uri, // iOS supports file:// URI directly
            });

        } catch (error) {
            console.error('Oops, snapshot failed', error);
            Alert.alert('Share Failed', 'Could not generate image.');
        }
    };

    return (
        <View style={styles.headerWrapper}>
            {/* This View is what gets captured */}
            <View
                ref={viewRef}
                style={styles.viralCard}
                collapsable={false} // Crucial for Android capture
            >
                <View style={styles.headerTopRow}>
                    <Text style={styles.headerLabel}>MONTHLY SUMMARY</Text>
                    <View style={styles.brandBadge}>
                        <Text style={styles.brandText}>SmartParagon</Text>
                        <CheckCircle2 size={12} color={THEME.primary} style={{ marginLeft: 4 }} />
                    </View>
                </View>

                <View style={styles.balanceRow}>
                    <Text style={styles.balanceText}>$1,438.80</Text>
                    <View style={styles.trendBadge}>
                        <TrendingDown size={14} color={THEME.success} style={{ marginRight: 4 }} />
                        <Text style={styles.trendText}>12% vs last mo</Text>
                    </View>
                </View>

                {/* Visual decoration only for the viral card */}
                <View style={styles.viralFooter}>
                    <View style={styles.progressBarBg}>
                        <View style={styles.progressBarFill} />
                    </View>
                    <Text style={styles.budgetLeftText}>$560 left in budget</Text>
                </View>
            </View>

            {/* The Share Button (Outside the capture view so it isn't in the image) */}
            <TouchableOpacity
                style={styles.shareButton}
                onPress={handleShare}
                activeOpacity={0.7}
            >
                <Share2 size={20} color={THEME.primary} />
            </TouchableOpacity>
        </View>
    );
};

const ReceiptCard = ({ item, onPress }) => {
    const Icon = item.icon;
    return (
        <TouchableOpacity
            style={styles.cardContainer}
            activeOpacity={0.7}
            onPress={onPress}
        >
            <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                <Icon size={20} color={item.color} strokeWidth={2.5} />
            </View>
            <View style={styles.cardInfo}>
                <Text style={styles.storeText}>{item.store}</Text>
                <Text style={styles.dateText}>{item.date}</Text>
            </View>
            <Text style={styles.amountText}>-${item.amount}</Text>
        </TouchableOpacity>
    );
};

const TicketNotch = ({ color }) => (
    <View style={[styles.ticketNotch, { backgroundColor: color }]} />
);

// --- Screens ---

const ReceiptDetailScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const { item } = route.params;
    const Icon = item.icon;
    const ambientColor = item.color;

    return (
        <View style={{ flex: 1, backgroundColor: '#f2f2f2' }}>
            <View style={[styles.ambientGlow, { backgroundColor: ambientColor }]} />

            <View style={[styles.detailHeader, { paddingTop: insets.top }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.roundButton}>
                    <ArrowLeft size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.detailHeaderTitle}>Receipt</Text>
                <TouchableOpacity style={styles.roundButton}>
                    <MoreHorizontal size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 100 }}>
                <View style={styles.ticketContainer}>
                    <View style={styles.ticketTop}>
                        <View style={[styles.brandIconShadow, { shadowColor: item.color }]}>
                            <View style={[styles.brandIconBig, { backgroundColor: item.color }]}>
                                <Icon size={32} color="#fff" strokeWidth={2.5} />
                            </View>
                        </View>
                        <Text style={styles.ticketStore}>{item.store}</Text>
                        <Text style={styles.ticketAmount}>${item.amount}</Text>
                        <View style={styles.ticketMetaRow}>
                            <View style={styles.ticketMetaItem}>
                                <Clock size={12} color={THEME.textTertiary} />
                                <Text style={styles.ticketMetaText}>{item.date}, {item.time}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.tearLineContainer}>
                        <TicketNotch color="#f2f2f2" />
                        <View style={styles.dashedLine} />
                        <TicketNotch color="#f2f2f2" />
                    </View>
                    <View style={styles.ticketBottom}>
                        <View style={styles.locationRow}>
                            <MapPin size={14} color={THEME.textSecondary} />
                            <Text style={styles.locationText}>{item.location}</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.itemsContainer}>
                            {item.items.map((prod, i) => (
                                <View key={i} style={styles.itemRow}>
                                    <View style={styles.itemLeft}>
                                        <View style={styles.qtyBadge}><Text style={styles.qtyText}>{prod.qty || '-'}</Text></View>
                                        <View>
                                            <Text style={styles.itemName}>{prod.name}</Text>
                                            {prod.desc && <Text style={styles.itemDesc}>{prod.desc}</Text>}
                                        </View>
                                    </View>
                                    <Text style={styles.itemPrice}>{prod.price}</Text>
                                </View>
                            ))}
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Total Paid</Text>
                            <Text style={styles.totalValue}>${item.amount}</Text>
                        </View>
                        <View style={styles.barcodePlaceholder}>
                            <Text style={styles.barcodeText}>||| || ||||| ||| || |||| ||||</Text>
                            <Text style={styles.orderId}>Order #24829-9921</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.actionsRow}>
                    <TouchableOpacity style={styles.actionBtn}>
                        <View style={styles.actionIconCircle}><Share2 size={20} color={THEME.text} /></View>
                        <Text style={styles.actionLabel}>Share</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn}>
                        <View style={styles.actionIconCircle}><Download size={20} color={THEME.text} /></View>
                        <Text style={styles.actionLabel}>Save PDF</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn}>
                        <View style={styles.actionIconCircle}><HelpCircle size={20} color={THEME.text} /></View>
                        <Text style={styles.actionLabel}>Support</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
};

const HomeFeedScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    return (
        <View style={[styles.screenBase, { paddingTop: insets.top }]}>
            <StatusBar barStyle="dark-content" backgroundColor={THEME.background} />
            <View style={styles.topSection}>
                <FinancialHeader />
            </View>
            <View style={styles.listSection}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Receipts</Text>
                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.seeAllText}>See All</Text>
                        <ArrowRight size={14} color={THEME.primary} />
                    </TouchableOpacity>
                </View>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
                    {MOCK_RECEIPTS.map((item) => (
                        <ReceiptCard
                            key={item.id}
                            item={item}
                            onPress={() => navigation.navigate('ReceiptDetail', { item })}
                        />
                    ))}
                </ScrollView>
            </View>
        </View>
    );
};

const HomeStack = createNativeStackNavigator();
const HomeStackNavigator = () => (
    <HomeStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_bottom' }}>
        <HomeStack.Screen name="HomeFeed" component={HomeFeedScreen} />
        <HomeStack.Screen name="ReceiptDetail" component={ReceiptDetailScreen} />
    </HomeStack.Navigator>
);

const ScanScreen = () => <View style={styles.centerContainer}><Text style={styles.placeholderText}>Scanner Active</Text></View>;
const ProfileScreen = () => <View style={styles.centerContainer}><Text style={styles.placeholderText}>User Profile</Text></View>;

const TabIcon = ({ focused, icon: Icon, label }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    useEffect(() => { Animated.spring(scaleAnim, { toValue: focused ? 1.1 : 1, useNativeDriver: true }).start(); }, [focused]);
    return (
        <Animated.View style={{ alignItems: 'center', transform: [{ scale: scaleAnim }] }}>
            <Icon size={24} color={focused ? THEME.primary : THEME.textSecondary} strokeWidth={focused ? 2.5 : 2} />
            <Text style={[styles.tabLabel, { color: focused ? THEME.primary : THEME.textSecondary, fontWeight: focused ? '700' : '500' }]}>{label}</Text>
        </Animated.View>
    );
};

const FloatingScanButton = ({ children, onPress }) => (
    <TouchableOpacity style={styles.floatingButtonContainer} onPress={onPress} activeOpacity={0.9}>
        <View style={styles.floatingButtonCircle}>{children}</View>
    </TouchableOpacity>
);

const Tab = createBottomTabNavigator();
const MainNavigation = () => {
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator screenOptions={{ headerShown: false, tabBarShowLabel: false, tabBarStyle: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: THEME.surface, height: 70 + insets.bottom, borderTopWidth: 0, elevation: 0, paddingTop: 10, ...styles.navShadow } }}>
            <Tab.Screen name="HomeTab" component={HomeStackNavigator} options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={Home} label="HOME" /> }} />
            <Tab.Screen name="Scan" component={ScanScreen} options={{ tabBarIcon: () => <ScanLine size={32} color="#fff" strokeWidth={2.5} />, tabBarButton: (props) => <FloatingScanButton {...props} /> }} />
            <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={User} label="PROFILE" /> }} />
        </Tab.Navigator>
    );
};

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <MainNavigation />
            </NavigationContainer>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    screenBase: { flex: 1, backgroundColor: THEME.background },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: THEME.background },

    // --- Financial Header & Share Styles ---
    topSection: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 25, backgroundColor: THEME.background },
    headerWrapper: { position: 'relative', marginTop: 10 },

    // The Card that gets captured
    viralCard: {
        backgroundColor: THEME.surface,
        borderRadius: 24,
        padding: 24,
        // Shadows help the viral image look 3D
        shadowColor: THEME.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 8,
    },
    headerTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    headerLabel: { fontSize: 11, fontWeight: '800', color: THEME.textSecondary, letterSpacing: 1, textTransform: 'uppercase' },
    brandBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f1f5f9', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
    brandText: { fontSize: 10, fontWeight: '700', color: THEME.text },

    balanceRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 },
    balanceText: { fontSize: 38, fontWeight: '800', color: THEME.text, letterSpacing: -1.5 },
    trendBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.successLight, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, marginBottom: 8 },
    trendText: { fontSize: 12, fontWeight: '700', color: THEME.success },

    viralFooter: { marginTop: 4 },
    progressBarBg: { height: 6, backgroundColor: '#f1f5f9', borderRadius: 3, overflow: 'hidden', marginBottom: 8 },
    progressBarFill: { width: '70%', height: '100%', backgroundColor: THEME.primary, borderRadius: 3 },
    budgetLeftText: { fontSize: 12, color: THEME.textSecondary, fontWeight: '500' },

    // The Share Trigger Button
    shareButton: {
        position: 'absolute',
        right: -8,
        top: -8,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#f1f5f9',
        zIndex: 10,
    },

    // --- Main Feed List ---
    listSection: { flex: 1, backgroundColor: THEME.surface, borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingHorizontal: 24, paddingTop: 30, shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.03, shadowRadius: 10, elevation: 5 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: THEME.text },
    seeAllText: { fontSize: 14, fontWeight: '600', color: THEME.primary, marginRight: 4 },

    // Receipt Card
    cardContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.surface, marginBottom: 16, paddingVertical: 8 },
    iconBox: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
    cardInfo: { flex: 1 },
    storeText: { fontSize: 16, fontWeight: '700', color: THEME.text, marginBottom: 4 },
    dateText: { fontSize: 13, color: THEME.textSecondary, fontWeight: '500' },
    amountText: { fontSize: 16, fontWeight: '700', color: THEME.text, fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },

    // --- Receipt Detail ---
    ambientGlow: { position: 'absolute', top: 0, left: 0, right: 0, height: 350, opacity: 0.8, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
    detailHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 10 },
    roundButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    detailHeaderTitle: { fontSize: 16, fontWeight: '600', color: '#fff' },

    ticketContainer: { marginTop: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 10 },
    ticketTop: { backgroundColor: THEME.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, alignItems: 'center' },
    brandIconShadow: { shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8, marginBottom: 16 },
    brandIconBig: { width: 64, height: 64, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
    ticketStore: { fontSize: 18, fontWeight: '600', color: THEME.textSecondary, marginBottom: 4 },
    ticketAmount: { fontSize: 40, fontWeight: '800', color: THEME.text, marginBottom: 16, fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
    ticketMetaRow: { flexDirection: 'row', gap: 12 },
    ticketMetaItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8fafc', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, gap: 6 },
    ticketMetaText: { fontSize: 12, color: THEME.textSecondary, fontWeight: '600' },

    tearLineContainer: { backgroundColor: THEME.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 20, overflow: 'hidden' },
    ticketNotch: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#f2f2f2', marginHorizontal: -10 },
    dashedLine: { flex: 1, height: 1, borderWidth: 1, borderColor: '#e2e8f0', borderStyle: 'dashed', marginHorizontal: 10 },

    ticketBottom: { backgroundColor: THEME.surface, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, padding: 24 },
    locationRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 16 },
    locationText: { fontSize: 13, color: THEME.textSecondary },
    divider: { height: 1, backgroundColor: THEME.divider, marginVertical: 16 },
    itemsContainer: { gap: 16 },
    itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    itemLeft: { flexDirection: 'row', gap: 12, flex: 1 },
    qtyBadge: { width: 24, height: 24, backgroundColor: '#f1f5f9', borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
    qtyText: { fontSize: 12, fontWeight: '600', color: THEME.textSecondary },
    itemName: { fontSize: 14, fontWeight: '600', color: THEME.text },
    itemDesc: { fontSize: 12, color: THEME.textTertiary, marginTop: 2 },
    itemPrice: { fontSize: 14, fontWeight: '600', color: THEME.text, fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    totalLabel: { fontSize: 16, fontWeight: '700', color: THEME.textSecondary },
    totalValue: { fontSize: 20, fontWeight: '800', color: THEME.text },
    barcodePlaceholder: { alignItems: 'center', gap: 4, opacity: 0.6 },
    barcodeText: { fontSize: 20, letterSpacing: 2, fontWeight: '900', color: THEME.text },
    orderId: { fontSize: 10, color: THEME.textSecondary },

    actionsRow: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginTop: 30 },
    actionBtn: { alignItems: 'center', gap: 8 },
    actionIconCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: THEME.surface, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
    actionLabel: { fontSize: 12, color: THEME.textSecondary, fontWeight: '600' },

    // Navigation
    tabLabel: { fontSize: 10, marginTop: 4, letterSpacing: 0.5 },
    navShadow: { shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 10 },
    floatingButtonContainer: { top: -40, justifyContent: 'center', alignItems: 'center' },
    floatingButtonCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: THEME.primary, justifyContent: 'center', alignItems: 'center', shadowColor: THEME.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8, borderWidth: 4, borderColor: THEME.surface },
    placeholderText: { fontSize: 24, fontWeight: 'bold', color: THEME.textSecondary }
});
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
    PanResponder,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, { useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePreferences } from '../context/PreferencesContext';

// --- Mock Data ---
export const MOCK_RECEIPTS = [
    {
        id: '1',
        store: 'Starbucks',
        date: 'Oct 24, 2023',
        time: '8:30 AM',
        amount: '12.50',
        icon: 'coffee',
        color: '#f97316',
        bg: '#ffedd5',
        location: 'Market St, SF',
        items: [
            {
                name: 'Pumpkin Spice Latte',
                desc: 'Grande, Oat milk',
                qty: 1,
                price: '6.50',
                category: 'Coffee & Drinks',
                categoryIcon: 'coffee',
                categoryColor: '#f97316'
            },
            {
                name: 'Everything Bagel',
                desc: 'Toasted',
                qty: 1,
                price: '3.50',
                category: 'Food',
                categoryIcon: 'shopping-bag',
                categoryColor: '#10b981'
            },
            {
                name: 'Cream Cheese',
                desc: null,
                qty: 1,
                price: '1.00',
                category: 'Food',
                categoryIcon: 'shopping-bag',
                categoryColor: '#10b981'
            },
            {
                name: 'Tip',
                desc: '15%',
                qty: null,
                price: '1.50',
                category: 'Other',
                categoryIcon: 'dollar-sign',
                categoryColor: '#94a3b8'
            },
        ]
    },
    {
        id: '2',
        store: 'Apple Store',
        date: 'Oct 23, 2023',
        time: '4:15 PM',
        amount: '1,299.00',
        icon: 'smartphone',
        color: '#3b82f6',
        bg: '#dbeafe',
        location: 'Union Square, SF',
        items: [
            {
                name: 'iPhone 15 Pro Max',
                desc: '256GB, Natural Titanium',
                qty: 1,
                price: '1,199.00',
                category: 'Electronics',
                categoryIcon: 'smartphone',
                categoryColor: '#3b82f6'
            },
            {
                name: 'AppleCare+',
                desc: '2 Years',
                qty: 1,
                price: '100.00',
                category: 'Insurance',
                categoryIcon: 'shield',
                categoryColor: '#8b5cf6'
            },
        ]
    },
    {
        id: '3',
        store: 'Whole Foods',
        date: 'Oct 23, 2023',
        time: '6:45 PM',
        amount: '42.30',
        icon: 'shopping-bag',
        color: '#10b981',
        bg: '#d1fae5',
        location: 'Dolores Park, SF',
        items: [
            {
                name: 'Organic Bananas',
                desc: '1.2 lb',
                qty: 1,
                price: '2.30',
                category: 'Produce',
                categoryIcon: 'package',
                categoryColor: '#10b981'
            },
            {
                name: 'Sourdough Bread',
                desc: 'Fresh Baked',
                qty: 1,
                price: '6.00',
                category: 'Bakery',
                categoryIcon: 'package',
                categoryColor: '#f59e0b'
            },
            {
                name: 'Almond Milk',
                desc: 'Unsweetened',
                qty: 1,
                price: '5.00',
                category: 'Dairy & Alternatives',
                categoryIcon: 'droplet',
                categoryColor: '#06b6d4'
            },
            {
                name: 'Salmon Fillet',
                desc: 'Wild Caught',
                qty: 1,
                price: '29.00',
                category: 'Meat & Seafood',
                categoryIcon: 'package',
                categoryColor: '#ef4444'
            },
        ]
    },
];

// --- Components ---

// --- Mock Summary Data ---
const SUMMARY_DATA = [
    {
        id: 'daily',
        label: 'DAILY SUMMARY',
        amount: '42.50',
        trend: '+5% vs yesterday',
        trendUp: true,
        budgetLeft: '25',
        progress: 0.65,
        color: '#f59e0b' // Amber
    },
    {
        id: 'weekly',
        label: 'WEEKLY SUMMARY',
        amount: '345.20',
        trend: '-8% vs last week',
        trendUp: false,
        budgetLeft: '154',
        progress: 0.45,
        color: '#3b82f6' // Blue
    },
    {
        id: 'monthly',
        label: 'MONTHLY SUMMARY',
        amount: '1,353.80',
        trend: '-12% vs last mo',
        trendUp: false,
        budgetLeft: '646',
        progress: 0.7,
        color: '#6366f1' // Indigo (Primary)
    },
    {
        id: 'yearly',
        label: 'YEARLY SUMMARY',
        amount: '15,240.00',
        trend: '+15% vs last year',
        trendUp: true,
        budgetLeft: '4,500',
        progress: 0.85,
        color: '#10b981' // Green
    }
];

const SummaryCard = ({ item, width }: { item: typeof SUMMARY_DATA[0], width: number }) => {
    const { currency, theme } = usePreferences();

    return (
        <View style={[styles.viralCard, { width: width, backgroundColor: theme.surface, shadowColor: item.color }]}>
            <View style={styles.headerTopRow}>
                <Text style={[styles.headerLabel, { color: theme.textSecondary }]}>{item.label}</Text>
                <View style={[styles.brandBadge, { backgroundColor: theme.divider }]}>
                    <Text style={[styles.brandText, { color: theme.text }]}>SmartReceipt</Text>
                    <Feather name="check-circle" size={12} color={item.color} style={{ marginLeft: 4 }} />
                </View>
            </View>

            <View style={styles.balanceRow}>
                <Text style={[styles.balanceText, { color: theme.text }]}>{currency.symbol}{item.amount}</Text>
                <View style={[styles.trendBadge, { backgroundColor: item.trendUp ? theme.errorLight : theme.successLight }]}>
                    <Feather
                        name={item.trendUp ? "trending-up" : "trending-down"}
                        size={14}
                        color={item.trendUp ? theme.error : theme.success}
                        style={{ marginRight: 4 }}
                    />
                    <Text style={[styles.trendText, { color: item.trendUp ? theme.error : theme.success }]}>{item.trend}</Text>
                </View>
            </View>

            <View style={styles.viralFooter}>
                <View style={[styles.progressBarBg, { backgroundColor: theme.divider }]}>
                    <View style={[styles.progressBarFill, { width: `${item.progress * 100}%`, backgroundColor: item.color }]} />
                </View>
                <Text style={[styles.budgetLeftText, { color: theme.textSecondary }]}>
                    {currency.symbol}{item.budgetLeft} left in budget
                </Text>
            </View>

            <TouchableOpacity
                style={[styles.shareButton, { backgroundColor: theme.surface, borderColor: theme.divider }]}
                activeOpacity={0.7}
            >
                <Feather name="share-2" size={20} color={theme.primary} />
            </TouchableOpacity>
        </View>
    );
};

const PaginationDot = ({ isActive, color, inactiveColor }: { isActive: boolean, color: string, inactiveColor: string }) => {
    const animatedStyle = useAnimatedStyle(() => {
        return {
            width: withSpring(isActive ? 32 : 8, { damping: 12, stiffness: 100 }),
            height: withSpring(isActive ? 12 : 8, { damping: 12, stiffness: 100 }),
            backgroundColor: withTiming(isActive ? color : inactiveColor, { duration: 200 }),
            borderRadius: withSpring(isActive ? 6 : 4),
        };
    });

    return <Animated.View style={[styles.paginationDot, animatedStyle]} />;
};

const SummaryCarousel = () => {
    const { theme } = usePreferences();
    const [activeIndex, setActiveIndex] = React.useState(2); // Start at Monthly (index 2)
    const scrollViewRef = React.useRef<ScrollView>(null);
    const CARD_WIDTH = 340; // Approximate width of the card
    const SPACING = 20; // Spacing between cards

    // Calculate total width of the pagination container for scrubbing
    // (N-1)*8 (inactive) + 20 (active) + (N-1)*6 (gap)
    const TOTAL_DOTS_WIDTH = (SUMMARY_DATA.length - 1) * 8 + 20 + (SUMMARY_DATA.length - 1) * 6;

    // Scroll to initial index on mount
    React.useEffect(() => {
        setTimeout(() => {
            scrollViewRef.current?.scrollTo({ x: activeIndex * (CARD_WIDTH + SPACING), animated: false });
        }, 100);
    }, []);

    const handleScroll = (event: any) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const index = Math.round(scrollPosition / (CARD_WIDTH + SPACING));
        setActiveIndex(index);
    };

    const scrollToIndex = (index: number) => {
        if (index >= 0 && index < SUMMARY_DATA.length) {
            scrollViewRef.current?.scrollTo({ x: index * (CARD_WIDTH + SPACING), animated: true });
            setActiveIndex(index);
        }
    };

    const panResponder = React.useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: (evt: any) => {
                const locationX = evt.nativeEvent.locationX;
                const step = TOTAL_DOTS_WIDTH / SUMMARY_DATA.length;
                const index = Math.floor(locationX / step);
                scrollToIndex(index);
            },
            onPanResponderMove: (evt: any) => {
                const locationX = evt.nativeEvent.locationX;
                const step = TOTAL_DOTS_WIDTH / SUMMARY_DATA.length;
                const index = Math.floor(locationX / step);
                scrollToIndex(index);
            },
        })
    ).current;

    return (
        <View>
            <ScrollView
                ref={scrollViewRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }} // Add padding for shadow
                onScroll={handleScroll}
                scrollEventThrottle={16}
                decelerationRate="fast"
                snapToInterval={CARD_WIDTH + SPACING} // Snap to card width + spacing
                snapToAlignment="center"
                disableIntervalMomentum={true} // Enforce single card snap on iOS
            >
                {SUMMARY_DATA.map((item, index) => (
                    <View key={item.id} style={{ marginRight: index === SUMMARY_DATA.length - 1 ? 0 : SPACING }}>
                        <SummaryCard item={item} width={CARD_WIDTH} />
                    </View>
                ))}
            </ScrollView>

            {/* Pagination Dots with Scrubbing */}
            <View
                style={styles.paginationContainer}
                {...panResponder.panHandlers}
            >
                {SUMMARY_DATA.map((_, index) => (
                    <PaginationDot
                        key={index}
                        isActive={index === activeIndex}
                        color={theme.primary}
                        inactiveColor={theme.divider}
                    />
                ))}
            </View>

            <TouchableOpacity
                style={[styles.shareButton, { backgroundColor: theme.surface, borderColor: theme.divider }]}
                activeOpacity={0.7}
            >
                <Feather name="share-2" size={20} color={theme.primary} />
            </TouchableOpacity>
        </View>
    );
};

const ReceiptCard = ({ item, onPress }: { item: any; onPress: () => void }) => {
    const { currency, theme } = usePreferences();

    return (
        <TouchableOpacity
            style={[styles.cardContainer, { backgroundColor: theme.surface }]}
            activeOpacity={0.7}
            onPress={onPress}
        >
            <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                <Feather name={item.icon} size={20} color={item.color} />
            </View>
            <View style={styles.cardInfo}>
                <Text style={[styles.storeText, { color: theme.text }]}>{item.store}</Text>
                <Text style={[styles.dateText, { color: theme.textSecondary }]}>{item.date}</Text>
            </View>
            <Text style={[styles.amountText, { color: theme.text }]}>-{currency.symbol}{item.amount}</Text>
        </TouchableOpacity>
    );
};

export default function HomeScreen() {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const { theme, isDarkMode } = usePreferences();

    return (
        <View style={[styles.screenBase, { paddingTop: insets.top, backgroundColor: theme.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />

            <View style={[styles.topSection, { backgroundColor: theme.background }]}>
                <SummaryCarousel />
            </View>

            <View style={[styles.listSection, { backgroundColor: theme.surface }]}>
                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Receipts</Text>
                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={[styles.seeAllText, { color: theme.primary }]}>See All</Text>
                        <Feather name="arrow-right" size={14} color={theme.primary} />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}
                >
                    {MOCK_RECEIPTS.map((item) => (
                        <ReceiptCard
                            key={item.id}
                            item={item}
                            onPress={() => navigation.navigate('ReceiptDetail' as never, { item } as never)}
                        />
                    ))}
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screenBase: {
        flex: 1,
    },

    // --- Financial Header & Share Styles ---
    topSection: {
        paddingTop: 10,
        paddingBottom: 15,
    },
    headerWrapper: {
        position: 'relative',
        marginTop: 10
    },

    // The Card
    viralCard: {
        borderRadius: 24,
        padding: 24,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 8,
    },
    headerTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12
    },
    headerLabel: {
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1,
        textTransform: 'uppercase'
    },
    brandBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12
    },
    brandText: {
        fontSize: 10,
        fontWeight: '700',
    },

    balanceRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: 20
    },
    balanceText: {
        fontSize: 38,
        fontWeight: '800',
        letterSpacing: -1.5
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 8
    },
    trendText: {
        fontSize: 12,
        fontWeight: '700',
    },

    viralFooter: {
        marginTop: 4
    },
    progressBarBg: {
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
        marginBottom: 8
    },
    progressBarFill: {
        width: '70%',
        height: '100%',
        borderRadius: 3
    },
    budgetLeftText: {
        fontSize: 12,
        fontWeight: '500'
    },

    // The Share Button
    shareButton: {
        position: 'absolute',
        right: -8,
        top: -8,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        borderWidth: 1,
        zIndex: 10,
    },

    // --- Main Feed List ---
    listSection: {
        flex: 1,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingHorizontal: 24,
        paddingTop: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
        elevation: 5
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    seeAllText: {
        fontSize: 14,
        fontWeight: '600',
        marginRight: 4
    },

    // Receipt Card
    cardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        paddingVertical: 8
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16
    },
    cardInfo: {
        flex: 1
    },
    storeText: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4
    },
    dateText: {
        fontSize: 13,
        fontWeight: '500'
    },
    amountText: {
        fontSize: 16,
        fontWeight: '700',
        fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace'
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -10,
        marginBottom: 10,
        gap: 6,
        paddingVertical: 10, // Increase touch area
        paddingHorizontal: 20 // Increase touch area
    },
    paginationDot: {
        // Height and width controlled by Reanimated
    }
});

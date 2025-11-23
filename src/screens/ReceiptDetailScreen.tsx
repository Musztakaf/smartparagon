import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import {
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePreferences } from '../context/PreferencesContext';

const TicketNotch = ({ color }: { color: string }) => (
    <View style={[styles.ticketNotch, { backgroundColor: color }]} />
);

export default function ReceiptDetailScreen() {
    const route = useRoute();
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const { currency, theme, isDarkMode } = usePreferences();
    const { item } = route.params as any;
    const ambientColor = item.color;

    return (
        <View style={{ flex: 1, backgroundColor: isDarkMode ? theme.background : '#f2f2f2' }}>
            <View style={[styles.ambientGlow, { backgroundColor: ambientColor }]} />

            <View style={[styles.detailHeader, { paddingTop: insets.top }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.roundButton}>
                    <Feather name="arrow-left" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.detailHeaderTitle}>Receipt</Text>
                <TouchableOpacity style={styles.roundButton}>
                    <Feather name="more-horizontal" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 100 }}>
                <View style={styles.ticketContainer}>
                    <View style={[styles.ticketTop, { backgroundColor: theme.surface }]}>
                        <View style={[styles.brandIconShadow, { shadowColor: item.color }]}>
                            <View style={[styles.brandIconBig, { backgroundColor: item.color }]}>
                                <Feather name={item.icon} size={32} color="#fff" />
                            </View>
                        </View>
                        <Text style={[styles.ticketStore, { color: theme.textSecondary }]}>{item.store}</Text>
                        <Text style={[styles.ticketAmount, { color: theme.text }]}>{currency.symbol}{item.amount}</Text>
                        <View style={styles.ticketMetaRow}>
                            <View style={[styles.ticketMetaItem, { backgroundColor: isDarkMode ? theme.background : '#f8fafc' }]}>
                                <Feather name="clock" size={12} color={theme.textTertiary} />
                                <Text style={[styles.ticketMetaText, { color: theme.textSecondary }]}>{item.date}, {item.time}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={[styles.tearLineContainer, { backgroundColor: theme.surface }]}>
                        <TicketNotch color={isDarkMode ? theme.background : '#f2f2f2'} />
                        <View style={[styles.dashedLine, { borderColor: theme.divider }]} />
                        <TicketNotch color={isDarkMode ? theme.background : '#f2f2f2'} />
                    </View>
                    <View style={[styles.ticketBottom, { backgroundColor: theme.surface }]}>
                        <View style={styles.locationRow}>
                            <Feather name="map-pin" size={14} color={theme.textSecondary} />
                            <Text style={[styles.locationText, { color: theme.textSecondary }]}>{item.location}</Text>
                        </View>
                        <View style={[styles.divider, { backgroundColor: theme.divider }]} />
                        <View style={styles.itemsContainer}>
                            {item.items.map((prod: any, i: number) => (
                                <View key={i} style={styles.itemRow}>
                                    <View style={styles.itemLeft}>
                                        <View style={[styles.qtyBadge, { backgroundColor: theme.divider }]}>
                                            <Text style={[styles.qtyText, { color: theme.textSecondary }]}>{prod.qty || '-'}</Text>
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={[styles.itemName, { color: theme.text }]}>{prod.name}</Text>
                                            {prod.desc && <Text style={[styles.itemDesc, { color: theme.textTertiary }]}>{prod.desc}</Text>}
                                            {prod.category && (
                                                <View style={[styles.categoryBadge, { backgroundColor: isDarkMode ? theme.background : '#f8fafc' }]}>
                                                    <Feather name={prod.categoryIcon} size={10} color={prod.categoryColor} />
                                                    <Text style={[styles.categoryText, { color: theme.textSecondary }]}>{prod.category}</Text>
                                                </View>
                                            )}
                                        </View>
                                    </View>
                                    <Text style={[styles.itemPrice, { color: theme.text }]}>{currency.symbol}{prod.price}</Text>
                                </View>
                            ))}
                        </View>
                        <View style={[styles.divider, { backgroundColor: theme.divider }]} />
                        <View style={styles.totalRow}>
                            <Text style={[styles.totalLabel, { color: theme.textSecondary }]}>Total Paid</Text>
                            <Text style={[styles.totalValue, { color: theme.text }]}>{currency.symbol}{item.amount}</Text>
                        </View>
                        <View style={styles.barcodePlaceholder}>
                            <Text style={[styles.barcodeText, { color: theme.text }]}>||| || ||||| ||| || |||| ||||</Text>
                            <Text style={[styles.orderId, { color: theme.textSecondary }]}>Order #24829-9921</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.actionsRow}>
                    <TouchableOpacity style={styles.actionBtn}>
                        <View style={[styles.actionIconCircle, { backgroundColor: theme.surface }]}>
                            <Feather name="share-2" size={20} color={theme.text} />
                        </View>
                        <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Share</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn}>
                        <View style={[styles.actionIconCircle, { backgroundColor: theme.surface }]}>
                            <Feather name="download" size={20} color={theme.text} />
                        </View>
                        <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Save PDF</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtn}>
                        <View style={[styles.actionIconCircle, { backgroundColor: theme.surface }]}>
                            <Feather name="help-circle" size={20} color={theme.text} />
                        </View>
                        <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Support</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    // --- Receipt Detail ---
    ambientGlow: { position: 'absolute', top: 0, left: 0, right: 0, height: 350, opacity: 0.8, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
    detailHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 10 },
    roundButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    detailHeaderTitle: { fontSize: 16, fontWeight: '600', color: '#fff' },

    ticketContainer: { marginTop: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 10 },
    ticketTop: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, alignItems: 'center' },
    brandIconShadow: { shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8, marginBottom: 16 },
    brandIconBig: { width: 64, height: 64, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
    ticketStore: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
    ticketAmount: { fontSize: 40, fontWeight: '800', marginBottom: 16, fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
    ticketMetaRow: { flexDirection: 'row', gap: 12 },
    ticketMetaItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, gap: 6 },
    ticketMetaText: { fontSize: 12, fontWeight: '600' },

    tearLineContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 20, overflow: 'hidden' },
    ticketNotch: { width: 20, height: 20, borderRadius: 10, marginHorizontal: -10 },
    dashedLine: { flex: 1, height: 1, borderWidth: 1, borderStyle: 'dashed', marginHorizontal: 10 },

    ticketBottom: { borderBottomLeftRadius: 24, borderBottomRightRadius: 24, padding: 24 },
    locationRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 16 },
    locationText: { fontSize: 13 },
    divider: { height: 1, marginVertical: 16 },
    itemsContainer: { gap: 16 },
    itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    itemLeft: { flexDirection: 'row', gap: 12, flex: 1 },
    qtyBadge: { width: 24, height: 24, borderRadius: 6, justifyContent: 'center', alignItems: 'center' },
    qtyText: { fontSize: 12, fontWeight: '600' },
    itemName: { fontSize: 14, fontWeight: '600' },
    itemDesc: { fontSize: 12, marginTop: 2 },
    categoryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
        alignSelf: 'flex-start'
    },
    categoryText: { fontSize: 10, fontWeight: '600' },
    itemPrice: { fontSize: 14, fontWeight: '600', fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    totalLabel: { fontSize: 16, fontWeight: '700' },
    totalValue: { fontSize: 20, fontWeight: '800' },
    barcodePlaceholder: { alignItems: 'center', gap: 4, opacity: 0.6 },
    barcodeText: { fontSize: 20, letterSpacing: 2, fontWeight: '900' },
    orderId: { fontSize: 10 },

    actionsRow: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginTop: 30 },
    actionBtn: { alignItems: 'center', gap: 8 },
    actionIconCircle: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
    actionLabel: { fontSize: 12, fontWeight: '600' },
});


import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';

const BLUE = '#1456B8';
const YELLOW = '#FFC928';
const BG = '#F5F7FB';

export default function DashboardScreen() {
  const router = useRouter();
  const [showReports, setShowReports] = useState(false);

  const packages = [
    { speed: '10 Mbps', price: '3,500' },
    { speed: '15 Mbps', price: '4,500' },
    { speed: '20 Mbps', price: '6,000' },
    { speed: '30 Mbps', price: '7,000' },
    { speed: '50 Mbps', price: '13,000' },
  ];

  const stats = [
    { icon: '👥', number: '150', label: 'Total Customers', route: '/(tabs)/customers' },
    { icon: '✓', number: '120', label: 'Paid Customers', route: '/(tabs)/payments' },
    { icon: '⌛', number: '30', label: 'Pending Payments', route: '/(tabs)/payments' },
    { icon: 'Rs.', number: '45K', label: 'Outstanding Amount', route: '/(tabs)/payments' },
  ];

  const actions = [
    { icon: '＋', title: 'Add Customer', onPress: () => router.push('/(tabs)/customers') },
    { icon: '💳', title: 'Add Payment', onPress: () => router.push('/(tabs)/payments') },
    { icon: '📦', title: 'Packages', onPress: () => router.push('/(tabs)/packages') },
    { icon: '📊', title: 'Reports', onPress: () => setShowReports(true) },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
      
      showsVerticalScrollIndicator={false}

      contentContainerStyle={{ paddingBottom: 125 }}

      >

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.brandContainer}>
            <Text style={styles.brand}>NAZIM NET ZONE</Text>
            <Text style={styles.subtitle}>ISP Business Management</Text>
            <View style={styles.brandLine} />
          </View>

          <Image
            source={require('../../assets/images/nazim-logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Welcome */}
        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>Welcome, Owner!</Text>
          <Text style={styles.welcomeSub}>
            Here is your business overview.
          </Text>
        </View>

        {/* Revenue */}
        <TouchableOpacity
          style={styles.revenueCard}
          activeOpacity={0.85}
          onPress={() => router.push('/(tabs)/payments')}
        >
          <View style={styles.revenueTop}>
            <View>
              <Text style={styles.cardLabel}>Monthly Revenue</Text>
              <Text style={styles.revenue}>Rs. 450,000</Text>
              <Text style={styles.revenueSub}>Demo financial data</Text>
            </View>
            <View style={styles.revenueIcon}>
              <Text style={{ fontSize: 25 }}>💰</Text>
            </View>
          </View>
          <Text style={styles.viewMore}>View Payments →</Text>
        </TouchableOpacity>

        {/* Business Overview */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Business Overview</Text>
          <Text style={styles.demoLabel}>DEMO DATA</Text>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={styles.statCard}
              activeOpacity={0.8}
              onPress={() => router.push(item.route as any)}
            >
              <View style={styles.statTop}>
                <Text style={styles.statIcon}>{item.icon}</Text>
                <Text style={styles.arrow}>↗</Text>
              </View>
              <Text style={styles.statNumber}>{item.number}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.actions}>
          {actions.map(item => (
            <TouchableOpacity
              key={item.title}
              style={styles.actionCard}
              activeOpacity={0.75}
              onPress={item.onPress}
            >
              <View style={styles.actionIconBox}>
                <Text style={styles.actionIcon}>{item.icon}</Text>
              </View>
              <Text style={styles.actionText}>{item.title}</Text>
              <Text style={styles.actionArrow}>→</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Packages */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Internet Packages</Text>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/packages')}
          >
            <Text style={styles.seeAll}>See All →</Text>
          </TouchableOpacity>
        </View>

        {packages.map(item => (
          <TouchableOpacity
            style={styles.packageCard}
            key={item.speed}
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/packages')}
          >
            <View style={styles.packageLeft}>
              <View style={styles.packageIcon}>
                <Text style={{ fontSize: 17 }}>🌐</Text>
              </View>
              <View>
                <Text style={styles.packageSpeed}>{item.speed}</Text>
                <Text style={styles.packageSub}>Unlimited Internet</Text>
              </View>
            </View>
            <View style={styles.packageRight}>
              <Text style={styles.packagePrice}>Rs. {item.price}</Text>
              <Text style={styles.packageMonth}>Per Month</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>NAZIM NET ZONE</Text>
          <Text style={styles.footerText}>
            Internet Service Provider Management
          </Text>
          <Text style={styles.copyright}>© 2026 All Rights Reserved</Text>
        </View>

      </ScrollView>

      {/* Reports Modal */}
      <Modal
        visible={showReports}
        transparent
        animationType="slide"
        onRequestClose={() => setShowReports(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Business Report</Text>
              <TouchableOpacity onPress={() => setShowReports(false)}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.reportSubtitle}>Monthly Business Summary</Text>

            <View style={styles.reportRow}>
              <Text style={styles.reportLabel}>Total Customers</Text>
              <Text style={styles.reportValue}>150</Text>
            </View>
            <View style={styles.reportRow}>
              <Text style={styles.reportLabel}>Paid Customers</Text>
              <Text style={styles.reportValue}>120</Text>
            </View>
            <View style={styles.reportRow}>
              <Text style={styles.reportLabel}>Pending Customers</Text>
              <Text style={styles.reportValue}>30</Text>
            </View>
            <View style={styles.reportRow}>
              <Text style={styles.reportLabel}>Monthly Revenue</Text>
              <Text style={styles.reportValue}>Rs. 450,000</Text>
            </View>
            <View style={styles.reportRow}>
              <Text style={styles.reportLabel}>Outstanding Amount</Text>
              <Text style={[styles.reportValue, { color: '#D68A00' }]}>
                Rs. 45,000
              </Text>
            </View>

            <Text style={styles.reportNote}>
              These figures are sample demo data, not live business records.
            </Text>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => {
                setShowReports(false);
                router.push('/(tabs)/payments');
              }}
            >
              <Text style={styles.saveText}>View Payments</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },

  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 17,
    minHeight: 105,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F5',
  },
  brandContainer: { flex: 1 },
  brand: {
    color: BLUE,
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  subtitle: {
    color: '#777',
    fontSize: 12,
    marginTop: 5,
    fontWeight: '500',
  },
  brandLine: {
    width: 48,
    height: 3,
    backgroundColor: YELLOW,
    borderRadius: 5,
    marginTop: 8,
  },
  logo: { width: 55, height: 55 },

  welcome: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 18 },
  welcomeTitle: { fontSize: 24, fontWeight: 'bold', color: '#172033' },
  welcomeSub: { color: '#777', marginTop: 5, fontSize: 13 },

  revenueCard: {
    backgroundColor: BLUE,
    marginHorizontal: 18,
    borderRadius: 18,
    padding: 21,
    elevation: 4,
  },
  revenueTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: { color: '#E4EDFF', fontSize: 14, fontWeight: '500' },
  revenue: {
    color: YELLOW,
    fontSize: 29,
    fontWeight: '900',
    marginTop: 10,
  },
  revenueSub: { color: '#DCE8FF', fontSize: 11, marginTop: 6 },
  revenueIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewMore: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 16,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172033',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 14,
  },
  demoLabel: {
    fontSize: 9,
    color: '#9A6A00',
    backgroundColor: '#FFF2CB',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 10,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  statCard: {
    width: '46%',
    backgroundColor: '#FFFFFF',
    margin: '2%',
    padding: 16,
    borderRadius: 15,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#EDF0F5',
  },
  statTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statIcon: { fontSize: 23, color: BLUE },
  arrow: { color: '#AAB4C4', fontSize: 17 },
  statNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: BLUE,
    marginTop: 12,
  },
  statLabel: { fontSize: 12, color: '#777', marginTop: 5 },

  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  actionCard: {
    width: '46%',
    backgroundColor: '#FFFFFF',
    margin: '2%',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDF0F5',
    elevation: 2,
  },
  actionIconBox: {
    width: 48,
    height: 48,
    backgroundColor: '#EAF1FF',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: { fontSize: 24, color: BLUE },
  actionText: {
    fontWeight: '700',
    marginTop: 10,
    color: '#263247',
    fontSize: 13,
  },
  actionArrow: { color: BLUE, marginTop: 5, fontSize: 16 },
  seeAll: { color: BLUE, fontWeight: '600', fontSize: 12 },

  packageCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 10,
    padding: 14,
    borderRadius: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDF0F5',
  },
  packageLeft: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  packageIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#EAF1FF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  packageSpeed: { fontSize: 15, fontWeight: 'bold', color: BLUE },
  packageSub: { color: '#999', fontSize: 10, marginTop: 4 },
  packageRight: { alignItems: 'flex-end' },
  packagePrice: { color: '#172033', fontWeight: 'bold', fontSize: 14 },
  packageMonth: { color: '#999', fontSize: 10, marginTop: 3 },

  footer: { padding: 27, alignItems: 'center' },
  footerBrand: { color: BLUE, fontWeight: '900', fontSize: 14 },
  footerText: { color: '#888', fontSize: 11, marginTop: 5 },
  copyright: { color: '#AAA', fontSize: 10, marginTop: 9 },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 21, fontWeight: 'bold', color: BLUE },
  closeText: { fontSize: 23, color: '#777' },
  reportSubtitle: { color: '#888', fontSize: 12, marginTop: 7, marginBottom: 15 },
  reportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F5',
  },
  reportLabel: { color: '#666', fontSize: 13 },
  reportValue: { color: '#172033', fontWeight: 'bold', fontSize: 13 },
  reportNote: {
    color: '#9A6A00',
    backgroundColor: '#FFF5D9',
    padding: 11,
    borderRadius: 8,
    fontSize: 11,
    marginTop: 15,
  },
  saveButton: {
    backgroundColor: BLUE,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  saveText: { color: '#FFFFFF', fontWeight: 'bold' },
});

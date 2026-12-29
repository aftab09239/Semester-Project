
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

const BLUE = '#1456B8';
const YELLOW = '#FFC928';

const packages = [
  { speed: '10 Mbps', price: '3,500' },
  { speed: '15 Mbps', price: '4,500' },
  { speed: '20 Mbps', price: '6,000' },
  { speed: '30 Mbps', price: '7,000' },
  { speed: '50 Mbps', price: '13,000' },
];

export default function PackagesScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Internet Packages</Text>
        <Text style={styles.subtitle}>
          Nazim Net Zone • Unlimited Plans
        </Text>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>
          Choose Your Packages
        </Text>
        <Text style={styles.bannerSub}>
          Available monthly internet plans
        </Text>
      </View>

      {packages.map((item, index) => (
        <View style={styles.card} key={item.speed}>
          <View style={styles.row}>
            <View>
              <Text style={styles.speed}>{item.speed}</Text>
              <Text style={styles.unlimited}>
                UNLIMITED INTERNET
              </Text>
            </View>

            <View style={styles.priceBox}>
              <Text style={styles.price}>
                Rs. {item.price}
              </Text>
              <Text style={styles.month}>Per Month</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Monthly Subscription
            </Text>
            <Text style={styles.packageNumber}>
              PLAN 0{index + 1}
            </Text>
          </View>
        </View>
      ))}

      <View style={styles.note}>
        <Text style={styles.noteTitle}>
          Business Information
        </Text>

        <Text style={styles.noteText}>
          Connection Advance: Rs. 10,000
        </Text>
        <Text style={styles.noteText}>
          Initial Cable: 50 Meters Included
        </Text>
        <Text style={styles.noteText}>
          Extra Cable: Rs. 50 Per Meter
        </Text>
        <Text style={styles.noteText}>
          Complaint Hours: 9 AM - 6 PM
        </Text>
        <Text style={styles.noteText}>
          Monthly Renewal: Before 4th Date
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  content: {
    paddingBottom: 110,
  },
  header: {
    padding: 22,
    paddingTop: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: BLUE,
  },
  subtitle: {
    color: '#777',
    marginTop: 5,
  },
  banner: {
    backgroundColor: BLUE,
    margin: 18,
    padding: 22,
    borderRadius: 15,
    borderBottomWidth: 5,
    borderBottomColor: YELLOW,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },
  bannerSub: {
    color: '#DCE8FF',
    marginTop: 7,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 12,
    padding: 18,
    borderRadius: 14,
    elevation: 3,
    shadowColor: '#233B5D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  speed: {
    fontSize: 23,
    fontWeight: 'bold',
    color: BLUE,
  },
  unlimited: {
    fontSize: 10,
    color: '#888',
    marginTop: 5,
  },
  priceBox: {
    backgroundColor: '#FFF7D9',
    padding: 12,
    borderRadius: 10,
  },
  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: BLUE,
  },
  month: {
    color: '#777',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4,
  },
  footer: {
    borderTopWidth: 1,
    borderColor: '#EEE',
    marginTop: 15,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerText: {
    color: '#777',
    fontSize: 11,
  },
  packageNumber: {
    color: BLUE,
    fontWeight: 'bold',
    fontSize: 11,
  },
  note: {
    backgroundColor: '#FFFFFF',
    margin: 18,
    padding: 18,
    borderRadius: 13,
    elevation: 3,
    marginBottom: 25,
  },
  noteTitle: {
    color: BLUE,
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 12,
  },
  noteText: {
    color: '#555',
    fontSize: 13,
    marginBottom: 9,
  },
});

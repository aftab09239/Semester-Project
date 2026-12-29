import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

const BLUE = '#1456B8';

const options = [
  { icon: '📊', title: 'Business Reports', desc: 'Monthly income and expenses' },
  { icon: '⚠️', title: 'Complaints', desc: 'Manage customer complaints' },
  { icon: '🔔', title: 'Payment Reminders', desc: 'Manage overdue payments' },
  { icon: '💰', title: 'Expenses', desc: 'Record business expenses' },
  { icon: '📋', title: 'Business Rules', desc: 'View connection policies' },
  { icon: '⚙️', title: 'Settings', desc: 'Manage owner account' },
];

export default function MoreScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>More Options</Text>
        <Text style={styles.subtitle}>
          Manage your business settings
        </Text>
      </View>

      {/* Business Profile */}
      <View style={styles.profile}>
        <Image
          source={require('../../assets/images/nazim-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.profileName}>Nazim Net Zone</Text>
        <Text style={styles.profileSub}>Owner Account</Text>
      </View>

      {/* Management Options */}
      {options.map(item => (
        <TouchableOpacity
          style={styles.option}
          key={item.title}
        >
          <Text style={styles.icon}>{item.icon}</Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.optionTitle}>{item.title}</Text>
            <Text style={styles.description}>{item.desc}</Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.version}>
        Nazim Net Zone • Version 1.0.0
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 120,
  },

  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  header: {
    padding: 22,
    paddingTop: 28,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: BLUE,
  },

  subtitle: {
    color: '#777',
    marginTop: 5,
  },

  profile: {
    backgroundColor: BLUE,
    margin: 18,
    padding: 22,
    borderRadius: 15,
    alignItems: 'center',
  },

  logo: {
    width: 100,
    height: 100,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
  },

  profileName: {
    color: 'white',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 12,
  },

  profileSub: {
    color: '#DCE8FF',
    marginTop: 5,
  },

  option: {
    backgroundColor: 'white',
    marginHorizontal: 18,
    marginBottom: 10,
    padding: 17,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  icon: {
    fontSize: 25,
  },

  optionTitle: {
    color: '#172033',
    fontWeight: 'bold',
    fontSize: 14,
  },

  description: {
    color: '#888',
    fontSize: 11,
    marginTop: 5,
  },

  arrow: {
    fontSize: 25,
    color: BLUE,
  },

  version: {
    textAlign: 'center',
    color: '#999',
    margin: 25,
    fontSize: 12,
  },
});

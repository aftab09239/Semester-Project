
import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  TextInput, Modal, Alert
} from 'react-native';

const BLUE = '#1456B8';

type Payment = {
  id: string;
  name: string;
  amount: number;
  method: string;
  status: 'Verified' | 'Pending';
  transactionId: string;
  date: string;
};

const initialPayments: Payment[] = [
  { id: 'TXN-1001', name: 'Ahmed Khan', amount: 6000, method: 'Easypaisa', status: 'Verified', transactionId: 'EP123456', date: '12 Dec 2026' },
  { id: 'TXN-1002', name: 'Ali Hassan', amount: 3500, method: 'Cash', status: 'Verified', transactionId: '', date: '12 Dec 2026' },
  { id: 'TXN-1003', name: 'Usman Ali', amount: 7000, method: 'JazzCash', status: 'Pending', transactionId: 'JC789123', date: '11 Dec 2026' },
  { id: 'TXN-1004', name: 'Bilal Ahmad', amount: 4500, method: 'Bank', status: 'Pending', transactionId: 'BK456789', date: '11 Dec 2026' },
];

const customerNames = ['Ahmed Khan', 'Ali Hassan', 'Usman Ali', 'Bilal Ahmad'];
const methods = ['Cash', 'Easypaisa', 'JazzCash', 'Bank'];

export default function PaymentsScreen() {
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);

  const [customer, setCustomer] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Cash');
  const [transactionId, setTransactionId] = useState('');

  const filtered = payments.filter(p =>
    filter === 'All' || p.status === filter
  );

  const revenue = payments
    .filter(p => p.status === 'Verified')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingAmount = payments
    .filter(p => p.status === 'Pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const savePayment = () => {
    if (!customer || !amount.trim()) {
      Alert.alert('Missing Information', 'Please select a customer and enter the amount.');
      return;
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid payment amount.');
      return;
    }

    const newPayment: Payment = {
      id: `TXN-${1001 + payments.length}`,
      name: customer,
      amount: numericAmount,
      method,
      status: 'Pending',
      transactionId: transactionId.trim(),
      date: new Date().toLocaleDateString('en-GB'),
    };

    setPayments(previous => [newPayment, ...previous]);
    resetForm();
    setShowForm(false);

    Alert.alert(
      'Payment Recorded',
      'Payment added as Pending. Verify it after checking the actual payment record.'
    );
  };

  const resetForm = () => {
    setCustomer('');
    setAmount('');
    setMethod('Cash');
    setTransactionId('');
  };

  const verifyPayment = (payment: Payment) => {
    Alert.alert(
      'Verify Payment',
      `Have you confirmed Rs. ${payment.amount.toLocaleString()} in your actual payment records?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm Verified',
          onPress: () => {
            setPayments(previous =>
              previous.map(p =>
                p.id === payment.id ? { ...p, status: 'Verified' } : p
              )
            );
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Payments</Text>
        <Text style={styles.subtitle}>Manage customer payments</Text>
      </View>

      <View style={styles.cards}>
        <View style={styles.box}>
          <Text style={styles.amount}>Rs. {revenue.toLocaleString()}</Text>
          <Text style={styles.label}>Verified Revenue</Text>
        </View>
        <View style={styles.box}>
          <Text style={[styles.amount, { color: '#D68A00' }]}>
            Rs. {pendingAmount.toLocaleString()}
          </Text>
          <Text style={styles.label}>Pending Amount</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowForm(true)}
      >
        <Text style={styles.addText}>+ Record New Payment</Text>
      </TouchableOpacity>

      <Text style={styles.section}>Transaction History</Text>

      <View style={styles.filters}>
        {['All', 'Verified', 'Pending'].map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setFilter(item)}
            style={[styles.filter, filter === item && styles.activeFilter]}
          >
            <Text style={{ color: filter === item ? 'white' : BLUE }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filtered.length === 0 ? (
        <Text style={styles.empty}>No transactions found.</Text>
      ) : filtered.map(payment => (
        <View style={styles.transaction} key={payment.id}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{payment.name}</Text>
              <Text style={styles.detail}>
                {payment.id} • {payment.method}
              </Text>
              {payment.transactionId ? (
                <Text style={styles.detail}>Ref: {payment.transactionId}</Text>
              ) : null}
              <Text style={styles.detail}>{payment.date}</Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.amount}>
                Rs. {payment.amount.toLocaleString()}
              </Text>
              <Text style={{
                color: payment.status === 'Verified' ? 'green' : '#D68A00',
                fontSize: 12,
                marginTop: 5,
                fontWeight: '600',
              }}>
                {payment.status}
              </Text>
            </View>
          </View>

          {payment.status === 'Pending' && (
            <TouchableOpacity
              style={styles.verifyButton}
              onPress={() => verifyPayment(payment)}
            >
              <Text style={styles.verifyText}>Mark as Verified</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      <Modal visible={showForm} animationType="slide" transparent
        onRequestClose={() => setShowForm(false)}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Record New Payment</Text>
                <TouchableOpacity onPress={() => setShowForm(false)}>
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.formLabel}>Select Customer</Text>
              <View style={styles.options}>
                {customerNames.map(item => (
                  <TouchableOpacity key={item}
                    style={[styles.option, customer === item && styles.selectedOption]}
                    onPress={() => setCustomer(item)}>
                    <Text style={[
                      styles.optionText,
                      customer === item && styles.selectedOptionText
                    ]}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.formLabel}>Payment Amount (Rs.)</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter amount"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
              />

              <Text style={styles.formLabel}>Payment Method</Text>
              <View style={styles.options}>
                {methods.map(item => (
                  <TouchableOpacity key={item}
                    style={[styles.option, method === item && styles.selectedOption]}
                    onPress={() => setMethod(item)}>
                    <Text style={[
                      styles.optionText,
                      method === item && styles.selectedOptionText
                    ]}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.formLabel}>Transaction ID (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter transaction reference"
                value={transactionId}
                onChangeText={setTransactionId}
                autoCapitalize="characters"
              />

              <Text style={styles.note}>
                New payments are saved as Pending until manually verified.
              </Text>

              <TouchableOpacity style={styles.saveButton} onPress={savePayment}>
                <Text style={styles.saveText}>Save Payment</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cancelButton}
                onPress={() => setShowForm(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingBottom: 120 },
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  header: { padding: 22, paddingTop: 28 },
  title: { fontSize: 25, fontWeight: 'bold', color: BLUE },
  subtitle: { color: '#777', marginTop: 5 },
  cards: { flexDirection: 'row', marginHorizontal: 12 },
  box: { backgroundColor: 'white', flex: 1, margin: 6, padding: 14, borderRadius: 12 },
  amount: { color: BLUE, fontSize: 16, fontWeight: 'bold' },
  label: { color: '#777', fontSize: 11, marginTop: 7 },
  addButton: { backgroundColor: BLUE, margin: 18, padding: 15, borderRadius: 10, alignItems: 'center' },
  addText: { color: 'white', fontWeight: 'bold' },
  section: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 20, marginVertical: 12 },
  filters: { flexDirection: 'row', gap: 10, marginHorizontal: 18, marginBottom: 15 },
  filter: { borderWidth: 1, borderColor: BLUE, borderRadius: 20, paddingHorizontal: 18, paddingVertical: 9 },
  activeFilter: { backgroundColor: BLUE },
  transaction: { backgroundColor: 'white', marginHorizontal: 18, marginBottom: 12, padding: 16, borderRadius: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontWeight: 'bold', color: '#172033' },
  detail: { color: '#888', fontSize: 11, marginTop: 6 },
  empty: { textAlign: 'center', color: '#888', margin: 25 },
  verifyButton: { backgroundColor: '#E6EEFF', padding: 11, borderRadius: 8, alignItems: 'center', marginTop: 14 },
  verifyText: { color: BLUE, fontWeight: 'bold' },
  modalBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 18 },
  modalContent: { backgroundColor: 'white', borderRadius: 18, padding: 20, maxHeight: '90%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: BLUE },
  closeText: { fontSize: 23, color: '#777' },
  formLabel: { fontSize: 14, fontWeight: '600', color: '#172033', marginTop: 15, marginBottom: 8 },
  input: { backgroundColor: '#F5F7FB', borderWidth: 1, borderColor: '#E2E6EF', padding: 13, borderRadius: 9, fontSize: 14 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: { borderWidth: 1, borderColor: '#D5DCE8', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 12 },
  selectedOption: { backgroundColor: BLUE, borderColor: BLUE },
  optionText: { color: '#444', fontWeight: '600', fontSize: 12 },
  selectedOptionText: { color: 'white' },
  note: { color: '#9A6A00', backgroundColor: '#FFF5D9', padding: 11, borderRadius: 8, marginTop: 18, fontSize: 12 },
  saveButton: { backgroundColor: '#168A50', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  saveText: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  cancelButton: { padding: 12, alignItems: 'center', marginTop: 5 },
  cancelText: { color: '#666', fontWeight: '600' },
});

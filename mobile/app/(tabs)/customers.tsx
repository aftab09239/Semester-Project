
import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView, StyleSheet,
  TouchableOpacity, Alert, Modal
} from 'react-native';

const BLUE = '#1456B8';
const packages = ['10 Mbps', '15 Mbps', '20 Mbps', '30 Mbps', '50 Mbps'];

type Customer = {
  id: string;
  name: string;
  phone: string;
  address: string;
  plan: string;
  status: 'Active' | 'Pending';
};

const initialCustomers: Customer[] = [
  { id: 'CUS-1001', name: 'Ahmed Khan', phone: '03001234567', address: 'Islamabad', plan: '20 Mbps', status: 'Active' },
  { id: 'CUS-1002', name: 'Ali Hassan', phone: '03111234567', address: 'Islamabad', plan: '10 Mbps', status: 'Active' },
  { id: 'CUS-1003', name: 'Usman Ali', phone: '03221234567', address: 'Islamabad', plan: '30 Mbps', status: 'Pending' },
  { id: 'CUS-1004', name: 'Bilal Ahmad', phone: '03331234567', address: 'Islamabad', plan: '15 Mbps', status: 'Active' },
];

export default function CustomersScreen() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [selected, setSelected] = useState<Customer | null>(null);
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [plan, setPlan] = useState('20 Mbps');
  const [status, setStatus] = useState<'Active' | 'Pending'>('Active');

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const resetForm = () => {
    setName('');
    setPhone('');
    setAddress('');
    setPlan('20 Mbps');
    setStatus('Active');
  };

  const addCustomer = () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    if (!/^03\d{9}$/.test(phone.trim())) {
      Alert.alert('Invalid Phone', 'Enter a valid 11-digit mobile number.');
      return;
    }

    const newCustomer: Customer = {
      id: `CUS-${1001 + customers.length}`,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      plan,
      status,
    };

    setCustomers(previous => [newCustomer, ...previous]);
    resetForm();
    setShowForm(false);
    Alert.alert('Success', 'Customer added successfully!');
  };

  const openDetails = (customer: Customer) => {
    setSelected(customer);
    setEditing(false);
  };

  const startEditing = () => {
    if (!selected) return;
    setName(selected.name);
    setPhone(selected.phone);
    setAddress(selected.address);
    setPlan(selected.plan);
    setStatus(selected.status);
    setEditing(true);
  };

  const saveChanges = () => {
    if (!selected) return;

    if (!name.trim() || !phone.trim() || !address.trim()) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    if (!/^03\d{9}$/.test(phone.trim())) {
      Alert.alert('Invalid Phone', 'Enter a valid 11-digit mobile number.');
      return;
    }

    const updated: Customer = {
      ...selected,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      plan,
      status,
    };

    setCustomers(previous =>
      previous.map(c => c.id === selected.id ? updated : c)
    );

    setSelected(updated);
    setEditing(false);
    Alert.alert('Success', 'Customer updated successfully!');
  };

  const deleteCustomer = () => {
    if (!selected) return;

    Alert.alert(
      'Delete Customer',
      `Are you sure you want to delete ${selected.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setCustomers(previous =>
              previous.filter(c => c.id !== selected.id)
            );
            setSelected(null);
            setEditing(false);
          },
        },
      ]
    );
  };

  const renderFormFields = () => (
    <>
      <Text style={styles.label}>Customer Name</Text>
      <TextInput style={styles.input} placeholder="Enter name"
        value={name} onChangeText={setName} />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput style={styles.input} placeholder="03XXXXXXXXX"
        value={phone} onChangeText={setPhone}
        keyboardType="phone-pad" maxLength={11} />

      <Text style={styles.label}>Address</Text>
      <TextInput style={styles.input} placeholder="Enter address"
        value={address} onChangeText={setAddress} />

      <Text style={styles.label}>Internet Package</Text>
      <View style={styles.options}>
        {packages.map(item => (
          <TouchableOpacity key={item}
            style={[styles.option, plan === item && styles.selectedOption]}
            onPress={() => setPlan(item)}>
            <Text style={[styles.optionText,
              plan === item && styles.selectedOptionText]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Customer Status</Text>
      <View style={styles.options}>
        {(['Active', 'Pending'] as const).map(item => (
          <TouchableOpacity key={item}
            style={[styles.option, status === item && styles.selectedOption]}
            onPress={() => setStatus(item)}>
            <Text style={[styles.optionText,
              status === item && styles.selectedOptionText]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Customers</Text>
          <Text style={styles.subtitle}>Manage your internet customers</Text>
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryNumber}>{customers.length}</Text>
          <Text style={styles.summaryLabel}>Total Customers</Text>
        </View>

        <TextInput style={styles.search}
          placeholder="Search name or phone..."
          value={search} onChangeText={setSearch} />

        <TouchableOpacity style={styles.addButton}
          onPress={() => {
            resetForm();
            setShowForm(!showForm);
          }}>
          <Text style={styles.addText}>
            {showForm ? 'Close Form' : '+ Add New Customer'}
          </Text>
        </TouchableOpacity>

        {showForm && (
          <View style={styles.form}>
            <Text style={styles.formTitle}>New Customer Details</Text>
            {renderFormFields()}
            <TouchableOpacity style={styles.saveButton} onPress={addCustomer}>
              <Text style={styles.saveText}>Save Customer</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.section}>Customer List</Text>

        {filtered.length === 0 ? (
          <Text style={styles.empty}>No customers found.</Text>
        ) : filtered.map(customer => (
          <TouchableOpacity key={customer.id}
            style={styles.card} onPress={() => openDetails(customer)}>
            <View style={styles.row}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {customer.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{customer.name}</Text>
                <Text style={styles.phoneText}>{customer.phone}</Text>
              </View>
              <Text style={[styles.status,
                { color: customer.status === 'Active' ? 'green' : '#D68A00' }]}>
                {customer.status}
              </Text>
            </View>
            <View style={styles.footer}>
              <Text style={styles.id}>{customer.id}</Text>
              <Text style={styles.plan}>{customer.plan}</Text>
            </View>
            <Text style={styles.tapHint}>Tap to view details</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal visible={selected !== null} animationType="slide"
        transparent onRequestClose={() => {
          setSelected(null);
          setEditing(false);
        }}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {editing ? 'Edit Customer' : 'Customer Details'}
                </Text>
                <TouchableOpacity onPress={() => {
                  setSelected(null);
                  setEditing(false);
                }}>
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              </View>

              {editing ? (
                <>
                  {renderFormFields()}
                  <TouchableOpacity style={styles.saveButton} onPress={saveChanges}>
                    <Text style={styles.saveText}>Save Changes</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.cancelButton}
                    onPress={() => setEditing(false)}>
                    <Text style={styles.cancelText}>Cancel Editing</Text>
                  </TouchableOpacity>
                </>
              ) : selected && (
                <>
                  <View style={styles.detailAvatar}>
                    <Text style={styles.detailAvatarText}>
                      {selected.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <Text style={styles.detailName}>{selected.name}</Text>
                  <Text style={styles.detailId}>{selected.id}</Text>

                  <View style={styles.detailBox}>
                    <Text style={styles.detailLabel}>Phone Number</Text>
                    <Text style={styles.detailValue}>{selected.phone}</Text>
                    <Text style={styles.detailLabel}>Address</Text>
                    <Text style={styles.detailValue}>{selected.address}</Text>
                    <Text style={styles.detailLabel}>Internet Package</Text>
                    <Text style={styles.detailValue}>{selected.plan}</Text>
                    <Text style={styles.detailLabel}>Status</Text>
                    <Text style={styles.detailValue}>{selected.status}</Text>
                  </View>

                  <TouchableOpacity style={styles.saveButton} onPress={startEditing}>
                    <Text style={styles.saveText}>Edit Customer</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteButton}
                    onPress={deleteCustomer}>
                    <Text style={styles.saveText}>Delete Customer</Text>
                  </TouchableOpacity>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingBottom: 120 },
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  header: { padding: 22, paddingTop: 28 },
  title: { fontSize: 25, fontWeight: 'bold', color: BLUE },
  subtitle: { color: '#777', marginTop: 5 },
  summary: { backgroundColor: BLUE, marginHorizontal: 18, padding: 20, borderRadius: 14 },
  summaryNumber: { color: 'white', fontSize: 30, fontWeight: 'bold' },
  summaryLabel: { color: '#DCE8FF' },
  search: { backgroundColor: 'white', margin: 18, padding: 15, borderRadius: 12, fontSize: 14 },
  addButton: { backgroundColor: BLUE, marginHorizontal: 18, padding: 15, borderRadius: 10, alignItems: 'center' },
  addText: { color: 'white', fontWeight: 'bold' },
  form: { backgroundColor: 'white', margin: 18, padding: 18, borderRadius: 14 },
  formTitle: { fontSize: 19, fontWeight: 'bold', color: BLUE, marginBottom: 10 },
  label: { fontSize: 14, fontWeight: '600', color: '#172033', marginBottom: 7, marginTop: 12 },
  input: { backgroundColor: '#F5F7FB', borderWidth: 1, borderColor: '#E2E6EF', padding: 13, borderRadius: 9, fontSize: 14 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 5 },
  option: { borderWidth: 1, borderColor: '#D5DCE8', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 13 },
  selectedOption: { backgroundColor: BLUE, borderColor: BLUE },
  optionText: { color: '#444', fontWeight: '600' },
  selectedOptionText: { color: 'white' },
  saveButton: { backgroundColor: '#168A50', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 22 },
  saveText: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  section: { fontSize: 18, fontWeight: 'bold', margin: 20, color: '#172033' },
  card: { backgroundColor: 'white', marginHorizontal: 18, marginBottom: 12, padding: 16, borderRadius: 13 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { backgroundColor: '#E6EEFF', width: 42, height: 42, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: BLUE, fontSize: 19, fontWeight: 'bold' },
  name: { fontWeight: 'bold', fontSize: 15, color: '#172033' },
  phoneText: { color: '#777', fontSize: 12, marginTop: 4 },
  status: { fontWeight: 'bold', fontSize: 12 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15, borderTopWidth: 1, borderTopColor: '#EEE', paddingTop: 12 },
  id: { color: '#888', fontSize: 12 },
  plan: { color: BLUE, fontWeight: 'bold' },
  tapHint: { color: '#9AA3B2', fontSize: 11, marginTop: 10, textAlign: 'right' },
  empty: { textAlign: 'center', color: '#888', margin: 25 },
  modalBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 18 },
  modalContent: { backgroundColor: 'white', borderRadius: 18, padding: 20, maxHeight: '90%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: BLUE },
  closeText: { fontSize: 23, color: '#777', paddingHorizontal: 5 },
  detailAvatar: { width: 65, height: 65, borderRadius: 35, backgroundColor: '#E6EEFF', alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  detailAvatarText: { color: BLUE, fontSize: 28, fontWeight: 'bold' },
  detailName: { textAlign: 'center', fontSize: 20, fontWeight: 'bold', marginTop: 12, color: '#172033' },
  detailId: { textAlign: 'center', color: '#888', marginTop: 4 },
  detailBox: { backgroundColor: '#F5F7FB', padding: 16, borderRadius: 12, marginTop: 20 },
  detailLabel: { color: '#888', fontSize: 12, marginTop: 10 },
  detailValue: { color: '#172033', fontSize: 15, fontWeight: '600', marginTop: 4 },
  deleteButton: { backgroundColor: '#D93636', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 12 },
  cancelButton: { padding: 13, alignItems: 'center', marginTop: 8 },
  cancelText: { color: '#666', fontWeight: '600' },
});

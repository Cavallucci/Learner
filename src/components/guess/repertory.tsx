import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Contact {
  id: string;
  number: string;
  name: string;
}

const Repertory = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [number, setNumber] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const saved = await AsyncStorage.getItem('@contacts');
      if (saved) setContacts(JSON.parse(saved));
    } catch (e) {
      console.log('Erreur de chargement', e);
    }
  };

  const saveContacts = async (newContacts: Contact[]) => {
    try {
      await AsyncStorage.setItem('@contacts', JSON.stringify(newContacts));
      setContacts(newContacts);
    } catch (e) {
      console.log('Erreur de sauvegarde', e);
    }
  };

  const addContact = async () => {
    if (!number || !name) {
      Alert.alert('Champs manquants', 'Merci de remplir les deux champs.');
      return;
    }

    const newContact = { id: Date.now().toString(), number, name };
    const updated = [...contacts, newContact];
    await saveContacts(updated);

    setNumber('');
    setName('');
  };

  const removeContact = async (id: string) => {
    const updated = contacts.filter(c => c.id !== id);
    await saveContacts(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mon répertoire</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Numéro"
          placeholderTextColor="#777"
          keyboardType="phone-pad"
          value={number}
          onChangeText={setNumber}
        />
        <TextInput
          style={styles.input}
          placeholder="Nom"
          placeholderTextColor="#777"
          value={name}
          onChangeText={setName}
        />
        <TouchableOpacity style={styles.addButton} onPress={addContact}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.contact}>
            <View>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactPhone}>{item.number}</Text>
            </View>
            <TouchableOpacity onPress={() => removeContact(item.id)}>
              <Text style={styles.delete}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aucun contact</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', padding: 16, marginTop: 40 },
  title: { color: 'white', fontSize: 22, fontWeight: '700', marginBottom: 16, textAlign: 'center' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  input: {
    flex: 1,
    backgroundColor: '#222',
    color: 'white',
    borderRadius: 10,
    padding: 10,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: '#3b82f6',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: { color: 'white', fontSize: 24, fontWeight: '700' },
  contact: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactName: { color: 'white', fontSize: 16 },
  contactPhone: { color: '#aaa' },
  delete: { color: '#f87171', fontSize: 20, fontWeight: '700' },
  empty: { color: '#555', textAlign: 'center', marginTop: 50 },
});

export default Repertory;
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dictionary } from '../../utils/constants';

interface Contact {
  id: string;
  number: string;
  name: string;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  question: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    padding: 10,
    width: '80%',
    fontSize: 18,
    textAlign: 'center',
    color: 'white',
  },
  button: {
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  feedback: {
    marginTop: 20,
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
});

const Guess = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [currentContact, setCurrentContact] = useState<Contact | null>(null);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState('');
  const [step, setStep] = useState<'phrase' | 'person'>('phrase');

  useEffect(() => {
    loadContacts();
  }, []);

  // Charger le répertoire
  async function loadContacts() {
    try {
      const saved = await AsyncStorage.getItem('@contacts');
      if (saved) {
        const parsed = JSON.parse(saved);
        setContacts(parsed);
        pickRandomContact(parsed);
      } else {
        Alert.alert('Aucun contact', 'Ajoute d’abord des contacts dans ton répertoire.');
      }
    } catch (e) {
      console.log('Erreur de chargement des contacts', e);
    }
  }

  // Choisir un contact au hasard
  function pickRandomContact(list: Contact[] = contacts) {
    if (!list.length) return;
    const random = list[Math.floor(Math.random() * list.length)];
    setCurrentContact(random);
    setFeedback('');
    setInput('');
    setStep('phrase');
  }

  // Convertit le numéro → phrase via le dictionnaire
  function numberToPhrase(num: string): string {
    const clean = num.replace(/\D/g, ''); // Supprime tout sauf chiffres
    const pairs = clean.match(/.{1,2}/g) || []; // Coupe par deux chiffres
    return pairs
      .map(pair => dictionary[pair] || '❓')
      .join(' ');
  }

  function checkAnswer() {
    if (!currentContact) return;

    const expectedPhrase = numberToPhrase(currentContact.number);
    const expectedName = currentContact.name.trim().toLowerCase();

    if (step === 'phrase') {
      if (input.trim().toLowerCase() === expectedPhrase.toLowerCase()) {
        setFeedback('✅ Correct ! Maintenant, à qui correspond ce numéro ?');
        setStep('person');
        setInput('');
      } else {
        setFeedback(`❌ Mauvais ! La phrase était : "${expectedPhrase}"`);
      }
    } else if (step === 'person') {
      if (input.trim().toLowerCase() === expectedName) {
        setFeedback(`🎉 Bravo ! C’était bien ${currentContact.name}.`);
        setTimeout(() => pickRandomContact(), 1500);
      } else {
        setFeedback(`❌ Raté ! C’était ${currentContact.name}.`);
        setTimeout(() => pickRandomContact(), 1500);
      }
    }
  }

  if (!currentContact) {
    return (
      <View style={styles.container}>
        <Text style={styles.feedback}>Aucun contact disponible 😕</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{currentContact.number}</Text>

      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder={
          step === 'phrase'
            ? 'Entre la phrase associée à ce numéro'
            : 'À qui correspond ce numéro ?'
        }
        placeholderTextColor="#666"
      />

      <TouchableOpacity onPress={checkAnswer} style={styles.button}>
        <Text style={styles.buttonText}>Valider</Text>
      </TouchableOpacity>

      {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}
    </View>
  );
};

export default Guess;

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { dictionary } from '../../utils/constants';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  question: {
    fontSize: 64,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    width: '80%',
    fontSize: 18,
    textAlign: 'center',
    color: '#fff',
  },
  button: {
    backgroundColor: '#007bff',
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
    color: '#fff',
  },
});

const Number = () => {
  const [number, setNumber] = useState(randomKey());
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState('');

  function randomKey() {
    const keys = Object.keys(dictionary);
    return keys[Math.floor(Math.random() * keys.length)];
  }

  function checkAnswer() {
    if (input.trim().toLowerCase() === dictionary[number].toLowerCase()) {
      setFeedback('✅ Correct !');
      setTimeout(() => {
        setNumber(randomKey());
        setInput('');
        setFeedback('');
      }, 1000);
    } else {
      setFeedback(`❌ Mauvais ! C’était : ${dictionary[number]}`);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{number}</Text>

      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Écris le mot associé"
        autoCapitalize="none"
      />

      <TouchableOpacity onPress={checkAnswer} style={styles.button}>
        <Text style={styles.buttonText}>Valider</Text>
      </TouchableOpacity>

      {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}
    </View>
  );
};

export default Number;

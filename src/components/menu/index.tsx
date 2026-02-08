import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import Word from '../word';
import Number from '../number';
import Levels from '../levels';
import Guess from '../guess';
import { MenuPage } from '../../types';
import Repertory from '../guess/repertory';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  burgerButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  bar: {
    width: 30,
    height: 3,
    backgroundColor: 'white',
    marginVertical: 4,
    borderRadius: 2,
  },
  menuContainer: {
    position: 'absolute',
    top: 80,
    left: 20,
    backgroundColor: '#222',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    elevation: 5,
  },
  menuItem: {
    paddingVertical: 8,
  },
  menuText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

const Menu = () => {
  const [selectedPage, setSelectedPage] = useState<MenuPage>('number');
  const [menuVisible, setMenuVisible] = useState(false);
  const menuOpacity = useState(new Animated.Value(0))[0];

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
    Animated.timing(menuOpacity, {
      toValue: menuVisible ? 0 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const selectPage = (page: MenuPage) => {
    setSelectedPage(page);
    toggleMenu();
  };

  return (
    <View style={styles.container}>
      {selectedPage === 'number' && <Number />}
      {selectedPage === 'word' && <Word />}
      {selectedPage === 'levels' && <Levels />}
      {selectedPage === 'guess' && <Guess />}
      {selectedPage === 'repertory' && <Repertory />}

      <TouchableOpacity style={styles.burgerButton} onPress={toggleMenu}>
        <View style={styles.bar} />
        <View style={styles.bar} />
        <View style={styles.bar} />
      </TouchableOpacity>

      {menuVisible && (
        <Animated.View style={[styles.menuContainer, { opacity: menuOpacity }]}>
          <TouchableOpacity style={styles.menuItem} onPress={() => selectPage('number')}>
            <Text style={styles.menuText}>Number</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => selectPage('word')}>
            <Text style={styles.menuText}>Word</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => selectPage('guess')}>
            <Text style={styles.menuText}>Guess what</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => selectPage('repertory')}>
            <Text style={styles.menuText}>Repertory</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => selectPage('levels')}>
            <Text style={styles.menuText}>Levels</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
};

export default Menu;

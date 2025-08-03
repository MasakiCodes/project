import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, SafeAreaView, Alert, ScrollView } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChevronDown } from 'lucide-react-native';

const CHESS_TITLES = [
  'None',
  'GM',
  'IM', 
  'FM',
  'NM',
  'CM',
  'WGM',
  'WIM',
  'WFM',
  'WCM'
];

export default function ProfileInfoScreen() {
  const [chessTitle, setChessTitle] = useState('');
  const [chessRating, setChessRating] = useState('');
  const [experience, setExperience] = useState('');
  const [quote, setQuote] = useState('');
  const [modalVisible, setModalVisible] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showTitleDropdown, setShowTitleDropdown] = useState(false);

  const handleSave = async () => {
    if (!chessTitle || !chessRating || !experience || !quote) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      const userProfileStr = await AsyncStorage.getItem('userProfile');
      let userProfile = userProfileStr ? JSON.parse(userProfileStr) : {};
      userProfile = { ...userProfile, chessTitle, chessRating, experience, quote };
      await AsyncStorage.setItem('userProfile', JSON.stringify(userProfile));
      setLoading(false);
      setModalVisible(false);
      router.replace('/(tabs)/profile');
    } catch (e) {
      setLoading(false);
      Alert.alert('Error', 'Failed to save profile info.');
    }
  };

  const selectTitle = (title: string) => {
    setChessTitle(title);
    setShowTitleDropdown(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {}}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.title}>Complete Your Profile</Text>
            
            <View style={styles.dropdownContainer}>
              <TouchableOpacity 
                style={styles.dropdownButton} 
                onPress={() => setShowTitleDropdown(!showTitleDropdown)}
              >
                <Text style={[styles.dropdownButtonText, !chessTitle && styles.placeholderText]}>
                  {chessTitle || 'Select Chess Title'}
                </Text>
                <ChevronDown size={20} color="#666" />
              </TouchableOpacity>
              
              {showTitleDropdown && (
                <View style={styles.dropdownList}>
                  <ScrollView style={styles.dropdownScroll}>
                    {CHESS_TITLES.map((title) => (
                      <TouchableOpacity
                        key={title}
                        style={styles.dropdownItem}
                        onPress={() => selectTitle(title)}
                      >
                        <Text style={styles.dropdownItemText}>{title}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>

            <TextInput
              style={styles.input}
              placeholder="Chess Rating"
              value={chessRating}
              onChangeText={setChessRating}
              keyboardType="numeric"
            />
            <TextInput
              style={styles.input}
              placeholder="Experience (years or description)"
              value={experience}
              onChangeText={setExperience}
            />
            <TextInput
              style={styles.input}
              placeholder="Your Chess Quote"
              value={quote}
              onChangeText={setQuote}
            />
            <TouchableOpacity style={styles.button} onPress={handleSave} disabled={loading}>
              <Text style={styles.buttonText}>{loading ? 'Saving...' : 'Save'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
  },
  dropdownContainer: {
    width: '100%',
    marginBottom: 16,
    position: 'relative',
  },
  dropdownButton: {
    width: '100%',
    height: 48,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownButtonText: {
    fontSize: 16,
    color: '#222',
  },
  placeholderText: {
    color: '#999',
  },
  dropdownList: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    maxHeight: 200,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dropdownScroll: {
    maxHeight: 200,
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#222',
  },
  input: {
    width: '100%',
    height: 48,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  button: {
    width: '100%',
    height: 48,
    backgroundColor: '#d4af37',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 
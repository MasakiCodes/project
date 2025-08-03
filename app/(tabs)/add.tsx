import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Trophy, Target, Clock, Calendar, Users, Award } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

interface UserProfile {
  username: string;
  email: string;
  chessTitle?: string;
  chessRating?: string;
  experience?: string;
  quote?: string;
}

interface Activity {
  id: string;
  user: {
    name: string;
    avatar: string;
    rating: number;
  };
  type: 'tournament' | 'training';
  title: string;
  date: string;
  duration: string;
  details: string;
  result?: string;
  likes: number;
  comments: number;
}

export default function AddActivityScreen() {
  const [activityType, setActivityType] = useState<'tournament' | 'training' | null>(null);
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [result, setResult] = useState('');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const profileStr = await AsyncStorage.getItem('userProfile');
      if (profileStr) {
        setUserProfile(JSON.parse(profileStr));
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  const generateActivityId = () => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const getTimeAgo = () => {
    return 'Just now';
  };

  const handleSubmit = async () => {
    if (!activityType || !title || !duration) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }

    if (!userProfile) {
      Alert.alert('Error', 'User profile not found. Please log in again.');
      return;
    }

    // Validate duration format
    const durationRegex = /^\d+h\s*\d*m?$|^\d+m$/;
    if (!durationRegex.test(duration)) {
      Alert.alert('Invalid Duration', 'Please use format like "2h 30m" or "45m"');
      return;
    }

    setIsSubmitting(true);

    try {
      // Create new activity
      const newActivity: Activity = {
        id: generateActivityId(),
        user: {
          name: userProfile.username,
          avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop', // Default avatar
          rating: parseInt(userProfile.chessRating || '1200'),
        },
        type: activityType,
        title: title.trim(),
        date: getTimeAgo(),
        duration: duration.trim(),
        details: description.trim(),
        result: activityType === 'tournament' ? result.trim() : undefined,
        likes: 0,
        comments: 0,
      };

      // Load existing activities
      const existingActivitiesStr = await AsyncStorage.getItem('activities');
      const existingActivities: Activity[] = existingActivitiesStr 
        ? JSON.parse(existingActivitiesStr) 
        : [];

      // Add new activity to the beginning
      const updatedActivities = [newActivity, ...existingActivities];

      // Save back to storage
      await AsyncStorage.setItem('activities', JSON.stringify(updatedActivities));

      Alert.alert(
        'Activity Added!',
        `Your ${activityType} activity has been shared with your chess community.`,
        [{ text: 'OK', onPress: () => {
          resetForm();
          router.push('../index');
        }}]
      );
    } catch (error) {
      console.error('Error saving activity:', error);
      Alert.alert('Error', 'Failed to save activity. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setActivityType(null);
    setTitle('');
    setDuration('');
    setDescription('');
    setResult('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add Activity</Text>
        <Text style={styles.headerSubtitle}>Share your chess journey</Text>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Activity Type</Text>
          <View style={styles.typeSelector}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                activityType === 'tournament' && styles.typeButtonActive,
              ]}
              onPress={() => setActivityType('tournament')}
            >
              <Trophy 
                size={24} 
                color={activityType === 'tournament' ? '#ffffff' : '#d4af37'} 
              />
              <Text style={[
                styles.typeButtonText,
                activityType === 'tournament' && styles.typeButtonTextActive,
              ]}>
                Tournament
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeButton,
                activityType === 'training' && styles.typeButtonActive,
              ]}
              onPress={() => setActivityType('training')}
            >
              <Target 
                size={24} 
                color={activityType === 'training' ? '#ffffff' : '#4a90e2'} 
              />
              <Text style={[
                styles.typeButtonText,
                activityType === 'training' && styles.typeButtonTextActive,
              ]}>
                Training
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Activity Details</Text>
          
          <View style={styles.inputGroup}>
            <View style={styles.inputContainer}>
              <Calendar size={20} color="#8e8e93" />
              <TextInput
                style={styles.input}
                placeholder="Activity title"
                value={title}
                onChangeText={setTitle}
                placeholderTextColor="#8e8e93"
              />
            </View>

            <View style={styles.inputContainer}>
              <Clock size={20} color="#8e8e93" />
              <TextInput
                style={styles.input}
                placeholder="Duration (e.g., 2h 30m)"
                value={duration}
                onChangeText={setDuration}
                placeholderTextColor="#8e8e93"
              />
            </View>

            <View style={styles.inputContainer}>
              <Users size={20} color="#8e8e93" />
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Description (rounds, puzzles solved, etc.)"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                placeholderTextColor="#8e8e93"
              />
            </View>

            {activityType === 'tournament' && (
              <View style={styles.inputContainer}>
                <Award size={20} color="#8e8e93" />
                <TextInput
                  style={styles.input}
                  placeholder="Result (e.g., 1st place, 5/7 points)"
                  value={result}
                  onChangeText={setResult}
                  placeholderTextColor="#8e8e93"
                />
              </View>
            )}
          </View>
        </View>

        <TouchableOpacity 
          style={[
            styles.submitButton,
            isSubmitting && styles.submitButtonDisabled
          ]} 
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Sharing...' : 'Share Activity'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#1a1625',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#d4af37',
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 12,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 10,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e5e7',
  },
  typeButtonActive: {
    backgroundColor: '#1a1625',
    borderColor: '#1a1625',
  },
  typeButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1625',
    marginLeft: 6,
  },
  typeButtonTextActive: {
    color: '#ffffff',
  },
  inputGroup: {
    gap: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e5e7',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1a1625',
    marginLeft: 10,
    fontWeight: '500',
  },
  textArea: {
    minHeight: 70,
  },
  submitButton: {
    backgroundColor: '#d4af37',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 6,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  submitButtonDisabled: {
    backgroundColor: '#e0e0e0',
    opacity: 0.7,
  },
});
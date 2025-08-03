import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Heart, MessageCircle, Trophy, Clock, Target } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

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

const MOCK_ACTIVITIES: Activity[] = [
  {
    id: '1',
    user: {
      name: 'Magnus Carlsen',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      rating: 2830,
    },
    type: 'tournament',
    title: 'Titled Tuesday Arena',
    date: '2 hours ago',
    duration: '3h 45m',
    details: 'Blitz tournament • 11 rounds',
    result: '1st place',
    likes: 127,
    comments: 23,
  },
  {
    id: '2',
    user: {
      name: 'Hikaru Nakamura',
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      rating: 2736,
    },
    type: 'training',
    title: 'Tactical Puzzles Session',
    date: '4 hours ago',
    duration: '1h 30m',
    details: 'Solved 45 puzzles • 89% accuracy',
    likes: 89,
    comments: 12,
  },
  {
    id: '3',
    user: {
      name: 'Judit Polgar',
      avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      rating: 2735,
    },
    type: 'tournament',
    title: 'Local Chess Club Championship',
    date: '1 day ago',
    duration: '6h 20m',
    details: 'Classical tournament • 7 rounds',
    result: '2nd place',
    likes: 156,
    comments: 31,
  },
  {
    id: '4',
    user: {
      name: 'Garry Kasparov',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      rating: 2812,
    },
    type: 'training',
    title: 'Endgame Study Session',
    date: '2 days ago',
    duration: '2h 15m',
    details: 'King and pawn endgames • 12 positions analyzed',
    likes: 201,
    comments: 45,
  },
];

function ActivityCard({ activity, onActivityUpdate }: { 
  activity: Activity; 
  onActivityUpdate: (updatedActivity: Activity) => void;
}) {
  const isTraining = activity.type === 'training';
  
  const handleUserPress = () => {
    // For now, only navigate to player profiles for mock users
    const userIdMap: Record<string, string> = {
      'Magnus Carlsen': '1',
      'Hikaru Nakamura': '2',
      'Judit Polgar': '3',
      'Garry Kasparov': '4',
    };
    
    const userId = userIdMap[activity.user.name];
    if (userId) {
      router.push(`/player/${userId}`);
    }
  };

  const handleLike = async () => {
    try {
      const updatedActivity = { ...activity, likes: activity.likes + 1 };
      onActivityUpdate(updatedActivity);
      
      // Update in storage
      const activitiesStr = await AsyncStorage.getItem('activities');
      if (activitiesStr) {
        const activities: Activity[] = JSON.parse(activitiesStr);
        const updatedActivities = activities.map(a => 
          a.id === activity.id ? updatedActivity : a
        );
        await AsyncStorage.setItem('activities', JSON.stringify(updatedActivities));
      }
    } catch (error) {
      console.error('Error updating like:', error);
    }
  };

  const handleComment = () => {
    // For now, just increment the comment count
    // In a real app, this would open a comment modal or navigate to comments
    handleLike(); // Reuse the like logic for now
  };
  
  return (
    <View style={styles.activityCard}>
      <View style={styles.cardHeader}>
        <TouchableOpacity onPress={handleUserPress}>
          <Image source={{ uri: activity.user.avatar }} style={styles.avatar} />
        </TouchableOpacity>
        <View style={styles.userInfo}>
          <TouchableOpacity onPress={handleUserPress}>
            <Text style={styles.userName}>{activity.user.name}</Text>
          </TouchableOpacity>
          <Text style={styles.userRating}>Rating: {activity.user.rating}</Text>
        </View>
        <View style={styles.activityType}>
          {isTraining ? (
            <Target size={20} color="#4a90e2" />
          ) : (
            <Trophy size={20} color="#d4af37" />
          )}
        </View>
      </View>
      
      <View style={styles.cardContent}>
        <Text style={styles.activityTitle}>{activity.title}</Text>
        <Text style={styles.activityDetails}>{activity.details}</Text>
        
        <View style={styles.activityMeta}>
          <View style={styles.metaItem}>
            <Clock size={16} color="#8e8e93" />
            <Text style={styles.metaText}>{activity.duration}</Text>
          </View>
          <Text style={styles.activityDate}>{activity.date}</Text>
        </View>
        
        {activity.result && (
          <View style={styles.resultBadge}>
            <Text style={styles.resultText}>{activity.result}</Text>
          </View>
        )}
      </View>
      
      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
          <Heart size={20} color="#8e8e93" />
          <Text style={styles.actionText}>{activity.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleComment}>
          <MessageCircle size={20} color="#8e8e93" />
          <Text style={styles.actionText}>{activity.comments}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function FeedScreen() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadActivities = async () => {
    try {
      const activitiesStr = await AsyncStorage.getItem('activities');
      const savedActivities: Activity[] = activitiesStr ? JSON.parse(activitiesStr) : [];
      
      // Combine saved activities with mock activities
      const allActivities = [...savedActivities, ...MOCK_ACTIVITIES];
      setActivities(allActivities);
    } catch (error) {
      console.error('Error loading activities:', error);
      setActivities(MOCK_ACTIVITIES);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleActivityUpdate = (updatedActivity: Activity) => {
    setActivities(prev => 
      prev.map(activity => 
        activity.id === updatedActivity.id ? updatedActivity : activity
      )
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadActivities();
  };

  // Load activities on mount
  useEffect(() => {
    loadActivities();
  }, []);

  // Refresh activities when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadActivities();
    }, [])
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>ChessConnect</Text>
          <Text style={styles.headerSubtitle}>Your chess community</Text>
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 16, color: '#8e8e93' }}>Loading activities...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ChessConnect</Text>
        <Text style={styles.headerSubtitle}>Your chess community</Text>
      </View>
      
      <ScrollView 
        style={styles.feed}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#d4af37"
            colors={["#d4af37"]}
          />
        }
      >
        {activities.length > 0 ? (
          activities.map((activity) => (
            <ActivityCard 
              key={activity.id} 
              activity={activity} 
              onActivityUpdate={handleActivityUpdate}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No activities yet</Text>
            <Text style={styles.emptyStateSubtext}>Be the first to share your chess journey!</Text>
          </View>
        )}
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
  feed: {
    flex: 1,
  },
  feedContent: {
    padding: 16,
    paddingBottom: 120,
  },
  activityCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 2,
  },
  userRating: {
    fontSize: 13,
    color: '#8e8e93',
    fontWeight: '500',
  },
  activityType: {
    padding: 6,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
  },
  cardContent: {
    marginBottom: 12,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 4,
  },
  activityDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 18,
  },
  activityMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: '#8e8e93',
    marginLeft: 4,
    fontWeight: '600',
  },
  activityDate: {
    fontSize: 13,
    color: '#8e8e93',
    fontWeight: '500',
  },
  resultBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#d4af37',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  resultText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
  },
  cardActions: {
    flexDirection: 'row',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    fontSize: 13,
    color: '#8e8e93',
    marginLeft: 4,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 10,
  },
  emptyStateSubtext: {
    fontSize: 15,
    color: '#8e8e93',
    textAlign: 'center',
  },
});
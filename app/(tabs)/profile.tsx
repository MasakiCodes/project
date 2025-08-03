import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Settings, Trophy, Target, TrendingUp, Calendar, Medal, Crown, Zap, LogOut } from 'lucide-react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  date: string;
}

interface Activity {
  id: string;
  type: 'tournament' | 'training';
  title: string;
  date: string;
  result?: string;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: '1',
    title: 'Tournament Victor',
    description: 'Won 5 tournaments',
    icon: <Crown size={24} color="#d4af37" />,
    date: '2 days ago',
  },
  {
    id: '2',
    title: 'Puzzle Master',
    description: 'Solved 1000 tactical puzzles',
    icon: <Target size={24} color="#4a90e2" />,
    date: '1 week ago',
  },
  {
    id: '3',
    title: 'Rating Milestone',
    description: 'Reached 2000 rating',
    icon: <TrendingUp size={24} color="#10b981" />,
    date: '2 weeks ago',
  },
];

const RECENT_ACTIVITIES: Activity[] = [
  {
    id: '1',
    type: 'tournament',
    title: 'Friday Night Blitz',
    date: '2 hours ago',
    result: '3rd place',
  },
  {
    id: '2',
    type: 'training',
    title: 'Endgame Practice',
    date: '1 day ago',
  },
  {
    id: '3',
    type: 'tournament',
    title: 'Weekend Rapid Arena',
    date: '3 days ago',
    result: '1st place',
  },
];

function StatCard({ title, value, subtitle, icon, color }: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        {icon}
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statSubtitle}>{subtitle}</Text>
    </View>
  );
}

function AchievementItem({ achievement }: { achievement: Achievement }) {
  return (
    <View style={styles.achievementItem}>
      <View style={styles.achievementIcon}>
        {achievement.icon}
      </View>
      <View style={styles.achievementInfo}>
        <Text style={styles.achievementTitle}>{achievement.title}</Text>
        <Text style={styles.achievementDescription}>{achievement.description}</Text>
        <Text style={styles.achievementDate}>{achievement.date}</Text>
      </View>
    </View>
  );
}

function ActivityItem({ activity }: { activity: Activity }) {
  return (
    <View style={styles.activityItem}>
      <View style={styles.activityIcon}>
        {activity.type === 'tournament' ? (
          <Trophy size={20} color="#d4af37" />
        ) : (
          <Target size={20} color="#4a90e2" />
        )}
      </View>
      <View style={styles.activityInfo}>
        <Text style={styles.activityTitle}>{activity.title}</Text>
        <Text style={styles.activityDate}>{activity.date}</Text>
      </View>
      {activity.result && (
        <View style={styles.activityResult}>
          <Text style={styles.resultText}>{activity.result}</Text>
        </View>
      )}
    </View>
  );
}

export default function ProfileScreen() {
  const [user, setUser] = useState<null | { username: string; email: string; chessTitle?: string; chessRating?: string; experience?: string; quote?: string }>(null);
  const [loading, setLoading] = useState(true);
  const [userActivities, setUserActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userProfile = await AsyncStorage.getItem('userProfile');
        if (userProfile) {
          const userData = JSON.parse(userProfile);
          setUser(userData);
          
          // Load user's activities
          const activitiesStr = await AsyncStorage.getItem('activities');
          if (activitiesStr) {
            const allActivities = JSON.parse(activitiesStr);
            const userOwnActivities = allActivities.filter(
              (activity: any) => activity.user.name === userData.username
            );
            setUserActivities(userOwnActivities);
          }
        } else {
          setUser(null);
        }
      } catch (e) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userProfile');
      setUser(null);
      router.replace('/(tabs)/signup');
    } catch (e) {
      Alert.alert('Error', 'Failed to logout.');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 20 }}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 20, marginBottom: 24 }}>No profile found.</Text>
          <TouchableOpacity
            style={{ backgroundColor: '#d4af37', padding: 16, borderRadius: 8 }}
            onPress={() => router.replace('/(tabs)/signup')}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <Image
            source={{
              uri: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
            }}
            style={styles.profileImage}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user.username}</Text>
            {user.chessTitle ? (
              <View style={styles.titleContainer}>
                <Medal size={16} color="#c0c0c0" />
                <Text style={styles.profileTitle}>{user.chessTitle}</Text>
              </View>
            ) : null}
            {user.chessRating ? (
              <Text style={styles.profileRating}>Rating: {user.chessRating}</Text>
            ) : null}
            {user.experience ? (
              <Text style={styles.profileExperience}>Experience: {user.experience}</Text>
            ) : null}
            {user.quote ? (
              <Text style={styles.profileQuote}>&quot;{user.quote}&quot;</Text>
            ) : null}
          </View>
        </View>
        
        <TouchableOpacity style={styles.settingsButton} onPress={handleLogout}>
          <LogOut size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.statsGrid}>
          <StatCard
            title="Games Played"
            value="1,247"
            subtitle="This month: 89"
            icon={<Trophy size={20} color="#d4af37" />}
            color="#d4af37"
          />
          <StatCard
            title="Training Hours"
            value="156h"
            subtitle="This month: 24h"
            icon={<Target size={20} color="#4a90e2" />}
            color="#4a90e2"
          />
          <StatCard
            title="Win Rate"
            value="73%"
            subtitle="Last 50 games"
            icon={<TrendingUp size={20} color="#10b981" />}
            color="#10b981"
          />
          <StatCard
            title="Followers"
            value="234"
            subtitle="Following: 156"
            icon={<Zap size={20} color="#f59e0b" />}
            color="#f59e0b"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          {ACHIEVEMENTS.map((achievement) => (
            <AchievementItem key={achievement.id} achievement={achievement} />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Recent Activity</Text>
          {userActivities.length > 0 ? (
            userActivities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No activities yet</Text>
              <Text style={styles.emptyStateSubtext}>Start sharing your chess journey!</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={20} color="#dc2626" />
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
    borderWidth: 3,
    borderColor: '#d4af37',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 4,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  profileTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#d4af37',
    marginLeft: 4,
  },
  profileRating: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
    opacity: 0.8,
  },
  profileExperience: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
    opacity: 0.8,
    marginTop: 4,
  },
  profileQuote: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
    opacity: 0.8,
    marginTop: 4,
    textAlign: 'center',
  },
  settingsButton: {
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a1625',
    marginBottom: 3,
  },
  statTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 2,
    textAlign: 'center',
  },
  statSubtitle: {
    fontSize: 11,
    color: '#8e8e93',
    fontWeight: '500',
    textAlign: 'center',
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
  achievementItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  achievementIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 3,
  },
  achievementDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 3,
  },
  achievementDate: {
    fontSize: 11,
    color: '#8e8e93',
    fontWeight: '500',
  },
  activityItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  activityIcon: {
    width: 36,
    height: 36,
    backgroundColor: '#f8f9fa',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 3,
  },
  activityDate: {
    fontSize: 13,
    color: '#8e8e93',
    fontWeight: '500',
  },
  activityResult: {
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
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  logoutButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#dc2626',
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#8e8e93',
    textAlign: 'center',
  },
});
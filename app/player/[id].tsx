import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, UserPlus, Trophy, Target, TrendingUp, Calendar, Medal, Crown, Zap } from 'lucide-react-native';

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

// Mock data for different players
const PLAYER_DATA: Record<string, any> = {
  '1': {
    name: 'Magnus Carlsen',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
    rating: 2830,
    title: 'GM',
    isFollowing: true,
    stats: {
      gamesPlayed: '2,847',
      trainingHours: '456h',
      winRate: '89%',
      followers: '1,200',
    },
    achievements: [
      {
        id: '1',
        title: 'World Champion',
        description: 'Current World Chess Champion',
        icon: <Crown size={24} color="#d4af37" />,
        date: '2013',
      },
      {
        id: '2',
        title: 'Rating Peak',
        description: 'Highest rating ever achieved: 2882',
        icon: <TrendingUp size={24} color="#10b981" />,
        date: '2014',
      },
    ],
    activities: [
      {
        id: '1',
        type: 'tournament',
        title: 'Candidates Tournament',
        date: '1 day ago',
        result: '1st place',
      },
      {
        id: '2',
        type: 'training',
        title: 'Opening Preparation',
        date: '2 days ago',
      },
    ],
  },
  '2': {
    name: 'Hikaru Nakamura',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
    rating: 2736,
    title: 'GM',
    isFollowing: false,
    stats: {
      gamesPlayed: '1,923',
      trainingHours: '234h',
      winRate: '76%',
      followers: '980',
    },
    achievements: [
      {
        id: '1',
        title: 'Speed Chess Master',
        description: 'Won multiple blitz championships',
        icon: <Zap size={24} color="#f59e0b" />,
        date: '2022',
      },
      {
        id: '2',
        title: 'Streaming Legend',
        description: 'Most popular chess streamer',
        icon: <Trophy size={24} color="#d4af37" />,
        date: '2021',
      },
    ],
    activities: [
      {
        id: '1',
        type: 'tournament',
        title: 'Speed Chess Championship',
        date: '3 hours ago',
        result: '2nd place',
      },
      {
        id: '2',
        type: 'training',
        title: 'Blitz Practice Session',
        date: '1 day ago',
      },
    ],
  },
  // Add more players as needed
};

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

export default function PlayerProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const player = PLAYER_DATA[id as string];

  if (!player) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Player not found</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const getTitleIcon = (title?: string) => {
    switch (title) {
      case 'GM':
        return <Crown size={16} color="#d4af37" />;
      case 'IM':
        return <Medal size={16} color="#c0c0c0" />;
      case 'WFM':
        return <Zap size={16} color="#cd7f32" />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#ffffff" />
        </TouchableOpacity>
        
        <View style={styles.profileSection}>
          <Image
            source={{ uri: player.avatar }}
            style={styles.profileImage}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{player.name}</Text>
            {player.title && (
              <View style={styles.titleContainer}>
                {getTitleIcon(player.title)}
                <Text style={styles.profileTitle}>{player.title}</Text>
              </View>
            )}
            <Text style={styles.profileRating}>Rating: {player.rating}</Text>
          </View>
        </View>
        
        <TouchableOpacity 
          style={[
            styles.followButton,
            player.isFollowing && styles.followButtonActive,
          ]}
        >
          <UserPlus 
            size={20} 
            color={player.isFollowing ? '#ffffff' : '#1a1625'} 
          />
          <Text style={[
            styles.followButtonText,
            player.isFollowing && styles.followButtonTextActive,
          ]}>
            {player.isFollowing ? 'Following' : 'Follow'}
          </Text>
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
            value={player.stats.gamesPlayed}
            subtitle="All time"
            icon={<Trophy size={20} color="#d4af37" />}
            color="#d4af37"
          />
          <StatCard
            title="Training Hours"
            value={player.stats.trainingHours}
            subtitle="Total logged"
            icon={<Target size={20} color="#4a90e2" />}
            color="#4a90e2"
          />
          <StatCard
            title="Win Rate"
            value={player.stats.winRate}
            subtitle="Overall"
            icon={<TrendingUp size={20} color="#10b981" />}
            color="#10b981"
          />
          <StatCard
            title="Followers"
            value={player.stats.followers}
            subtitle="Community"
            icon={<Zap size={20} color="#f59e0b" />}
            color="#f59e0b"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          {player.achievements.map((achievement: Achievement) => (
            <AchievementItem key={achievement.id} achievement={achievement} />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {player.activities.map((activity: Activity) => (
            <ActivityItem key={activity.id} activity={activity} />
          ))}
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
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 14,
    borderWidth: 3,
    borderColor: '#d4af37',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 22,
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
    fontSize: 15,
    color: '#ffffff',
    fontWeight: '600',
    opacity: 0.8,
  },
  followButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    borderRadius: 20,
  },
  followButtonActive: {
    backgroundColor: '#d4af37',
  },
  followButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1625',
    marginLeft: 4,
  },
  followButtonTextActive: {
    color: '#ffffff',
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
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1a1625',
    marginBottom: 3,
  },
  statTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 2,
    textAlign: 'center',
  },
  statSubtitle: {
    fontSize: 10,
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1625',
    marginBottom: 20,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#d4af37',
  },
});
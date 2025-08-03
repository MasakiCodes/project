import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { Search, UserPlus, Crown, Zap, Medal } from 'lucide-react-native';

interface Player {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  title?: string;
  isFollowing: boolean;
  activities: number;
  followers: number;
}

const FEATURED_PLAYERS: Player[] = [
  {
    id: '1',
    name: 'Magnus Carlsen',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 2830,
    title: 'GM',
    isFollowing: true,
    activities: 156,
    followers: 1200,
  },
  {
    id: '2',
    name: 'Hikaru Nakamura',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 2736,
    title: 'GM',
    isFollowing: false,
    activities: 89,
    followers: 980,
  },
  {
    id: '3',
    name: 'Judit Polgar',
    avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 2735,
    title: 'GM',
    isFollowing: true,
    activities: 234,
    followers: 856,
  },
  {
    id: '4',
    name: 'Fabiano Caruana',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 2812,
    title: 'GM',
    isFollowing: false,
    activities: 145,
    followers: 743,
  },
  {
    id: '5',
    name: 'Alexandra Botez',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 2092,
    title: 'WFM',
    isFollowing: true,
    activities: 298,
    followers: 2100,
  },
  {
    id: '6',
    name: 'Levy Rozman',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 2421,
    title: 'IM',
    isFollowing: false,
    activities: 412,
    followers: 3200,
  },
];

function PlayerCard({ player, onToggleFollow }: { 
  player: Player; 
  onToggleFollow: (id: string) => void; 
}) {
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

  const handleViewProfile = () => {
    router.push(`/player/${player.id}`);
  };
  return (
    <TouchableOpacity style={styles.playerCard} onPress={handleViewProfile}>
      <Image source={{ uri: player.avatar }} style={styles.playerAvatar} />
      
      <View style={styles.playerInfo}>
        <View style={styles.playerHeader}>
          <Text style={styles.playerName}>{player.name}</Text>
          {player.title && (
            <View style={styles.titleBadge}>
              {getTitleIcon(player.title)}
              <Text style={styles.titleText}>{player.title}</Text>
            </View>
          )}
        </View>
        
        <Text style={styles.playerRating}>Rating: {player.rating}</Text>
        
        <View style={styles.playerStats}>
          <Text style={styles.statText}>{player.activities} activities</Text>
          <Text style={styles.statDivider}>•</Text>
          <Text style={styles.statText}>{player.followers} followers</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.followButton,
          player.isFollowing && styles.followButtonActive,
        ]}
        onPress={() => onToggleFollow(player.id)}
      >
        <UserPlus 
          size={18} 
          color={player.isFollowing ? '#ffffff' : '#1a1625'} 
        />
        <Text style={[
          styles.followButtonText,
          player.isFollowing && styles.followButtonTextActive,
        ]}>
          {player.isFollowing ? 'Following' : 'Follow'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default function SocialScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [players, setPlayers] = useState(FEATURED_PLAYERS);

  const handleToggleFollow = (playerId: string) => {
    setPlayers(prev => 
      prev.map(player => 
        player.id === playerId 
          ? { ...player, isFollowing: !player.isFollowing }
          : player
      )
    );
  };

  const filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chess Community</Text>
        <Text style={styles.headerSubtitle}>Discover and connect with players</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color="#8e8e93" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search players..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#8e8e93"
          />
        </View>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.sectionTitle}>Featured Players</Text>
        
        {filteredPlayers.map((player) => (
          <PlayerCard
            key={player.id}
            player={player}
            onToggleFollow={handleToggleFollow}
          />
        ))}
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
  searchContainer: {
    padding: 16,
    paddingBottom: 0,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e5e7',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1a1625',
    marginLeft: 10,
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1625',
    marginBottom: 12,
  },
  playerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  playerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  playerInfo: {
    flex: 1,
  },
  playerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  playerName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1625',
    marginRight: 6,
  },
  titleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  titleText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1a1625',
    marginLeft: 2,
  },
  playerRating: {
    fontSize: 13,
    color: '#8e8e93',
    fontWeight: '600',
    marginBottom: 4,
  },
  playerStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 11,
    color: '#8e8e93',
    fontWeight: '500',
  },
  statDivider: {
    fontSize: 11,
    color: '#8e8e93',
    marginHorizontal: 4,
  },
  followButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e5e7',
  },
  followButtonActive: {
    backgroundColor: '#1a1625',
    borderColor: '#1a1625',
  },
  followButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1625',
    marginLeft: 3,
  },
  followButtonTextActive: {
    color: '#ffffff',
  },
});
import { View, Text, Image, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { feedStyles as styles } from '../styles/feedStyles';

const FEED_POSTS = [
  {
    id: '1',
    author: 'Sarah Johnson',
    avatar: '👩‍💼',
    timestamp: '2 hours ago',
    content: 'Just finished an amazing project with the team! Really proud of what we accomplished.',
    likes: 234,
    comments: 45,
  },
  {
    id: '2',
    author: 'Mike Chen',
    avatar: '👨‍💻',
    timestamp: '4 hours ago',
    content: 'Excited to announce the launch of our new collaboration platform! 🚀',
    likes: 567,
    comments: 123,
  },
  {
    id: '3',
    author: 'Emma Davis',
    avatar: '👩‍🎨',
    timestamp: '6 hours ago',
    content: 'Love working with creative teams. The energy and ideas flowing today are incredible!',
    likes: 345,
    comments: 67,
  },
];

export default function FeedScreen() {
  const router = useRouter();

  const renderPost = ({ item }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.authorInfo}>
          <Text style={styles.authorAvatar}>{item.avatar}</Text>
          <View style={styles.authorDetails}>
            <Text style={styles.authorName}>{item.author}</Text>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.postContent}>{item.content}</Text>

      <View style={styles.postStats}>
        <TouchableOpacity style={styles.statItem}>
          <MaterialIcons name="favorite-border" size={20} color="#666" />
          <Text style={styles.statText}>{item.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.statItem}>
          <MaterialIcons name="message" size={20} color="#666" />
          <Text style={styles.statText}>{item.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.statItem}>
          <MaterialIcons name="share" size={20} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Feed</Text>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => router.push('profile')}
        >
          <MaterialIcons name="person" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* Feed List */}
      <FlatList
        data={FEED_POSTS}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />
    </View>
  );
}

import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { profileStyles as styles } from '../styles/profileStyles';

const PROFILE_DATA = {
  name: 'John Anderson',
  title: 'Product Designer & Collaborator',
  location: '🌍 San Francisco, CA',
  bio: 'Passionate about creating amazing products and collaborating with talented teams.',
  stats: [
    { label: 'Followers', value: '2.5K' },
    { label: 'Following', value: '842' },
    { label: 'Projects', value: '18' },
  ],
  badges: [
    { icon: '⭐', label: 'Top Collaborator' },
    { icon: '🎯', label: 'Project Lead' },
    { icon: '🚀', label: 'Innovator' },
  ],
  skills: ['UI/UX Design', 'Figma', 'React', 'Collaboration', 'Leadership', 'Prototyping'],
  recentWork: [
    { title: 'Mobile App Redesign', date: 'Mar 2026' },
    { title: 'Design System v2.0', date: 'Feb 2026' },
    { title: 'Team Workshop Series', date: 'Jan 2026' },
  ],
};

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity>
          <MaterialIcons name="more-vert" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Profile Avatar Section */}
      <View style={styles.avatarSection}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>👨‍💼</Text>
        </View>
        <Text style={styles.name}>{PROFILE_DATA.name}</Text>
        <Text style={styles.title}>{PROFILE_DATA.title}</Text>
        <Text style={styles.location}>{PROFILE_DATA.location}</Text>
        <Text style={styles.bio}>{PROFILE_DATA.bio}</Text>
      </View>

      {/* Edit Profile Button */}
      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </TouchableOpacity>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        {PROFILE_DATA.stats.map((stat, index) => (
          <View key={index} style={styles.statBox}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Badges Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 Badges</Text>
        <View style={styles.badgesContainer}>
          {PROFILE_DATA.badges.map((badge, index) => (
            <View key={index} style={styles.badge}>
              <Text style={styles.badgeIcon}>{badge.icon}</Text>
              <Text style={styles.badgeLabel}>{badge.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Skills Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💪 Skills</Text>
        <View style={styles.skillsContainer}>
          {PROFILE_DATA.skills.map((skill, index) => (
            <View key={index} style={styles.skillTag}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Recent Work Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📋 Recent Work</Text>
        {PROFILE_DATA.recentWork.map((work, index) => (
          <TouchableOpacity key={index} style={styles.workCard}>
            <Text style={styles.workTitle}>{work.title}</Text>
            <Text style={styles.workDate}>{work.date}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.messageButton}>
          <MaterialIcons name="message" size={20} color="#fff" />
          <Text style={styles.messageButtonText}>Message</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.followButton}>
          <MaterialIcons name="person-add" size={20} color="#007AFF" />
          <Text style={styles.followButtonText}>Follow</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

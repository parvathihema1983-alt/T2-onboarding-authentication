import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function StudentScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>MY APP</Text>
        <Text style={styles.title}>Student Dashboard</Text>
        <Text style={styles.subtitle}>
          Welcome! Keep learning and growing.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Your Learning Space</Text>

      <View style={styles.card}>
        <Text style={styles.emoji}>📚</Text>
        <Text style={styles.cardTitle}>My Learning</Text>
        <Text style={styles.description}>
          Explore your learning materials and courses.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.emoji}>📝</Text>
        <Text style={styles.cardTitle}>My Activities</Text>
        <Text style={styles.description}>
          View and complete your assigned activities.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.emoji}>📊</Text>
        <Text style={styles.cardTitle}>My Progress</Text>
        <Text style={styles.description}>
          Track your learning progress and achievements.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FF',
  },
  header: {
    backgroundColor: '#263B80',
    padding: 28,
    paddingTop: 55,
    paddingBottom: 35,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  logo: {
    color: '#DCE4FF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 25,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#DCE4FF',
    fontSize: 14,
    marginTop: 10,
  },
  sectionTitle: {
    color: '#263B80',
    fontSize: 20,
    fontWeight: 'bold',
    margin: 22,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 22,
    borderRadius: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#263B80',
  },
  emoji: {
    fontSize: 30,
    marginBottom: 10,
  },
  cardTitle: {
    color: '#263B80',
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    color: '#777777',
    fontSize: 14,
    marginTop: 7,
    lineHeight: 21,
  },
});
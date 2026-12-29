import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function MentorScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>MY APP</Text>
        <Text style={styles.title}>Mentor Dashboard</Text>
        <Text style={styles.subtitle}>
          Welcome! Guide students towards success.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Your Workspace</Text>

      <View style={styles.card}>
        <Text style={styles.emoji}>👥</Text>
        <Text style={styles.cardTitle}>Student Management</Text>
        <Text style={styles.description}>
          View and manage student information.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.emoji}>📋</Text>
        <Text style={styles.cardTitle}>Assigned Tasks</Text>
        <Text style={styles.description}>
          Organize and monitor assigned tasks.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.emoji}>📈</Text>
        <Text style={styles.cardTitle}>Student Progress</Text>
        <Text style={styles.description}>
          Monitor student learning progress.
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
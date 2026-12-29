import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function RoleScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState('');

  const continueToDashboard = () => {
    if (selectedRole === 'Student') {
      router.push('/task2/student');
    } else if (selectedRole === 'Mentor') {
      router.push('/task2/mentor');
    } else {
      Alert.alert('Select Role', 'Please choose Student or Mentor.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>MY APP</Text>

      <Text style={styles.title}>Choose Your Role</Text>
      <Text style={styles.subtitle}>
        Select how you want to use the application.
      </Text>

      <TouchableOpacity
        style={[
          styles.card,
          selectedRole === 'Student' && styles.selectedCard,
        ]}
        onPress={() => setSelectedRole('Student')}
      >
        <Text style={styles.emoji}>🎓</Text>
        <Text style={styles.cardTitle}>Student</Text>
        <Text style={styles.cardDescription}>
          Learn, complete activities and track your progress.
        </Text>
        {selectedRole === 'Student' && (
          <Text style={styles.selectedText}>✓ Selected</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.card,
          selectedRole === 'Mentor' && styles.selectedCard,
        ]}
        onPress={() => setSelectedRole('Mentor')}
      >
        <Text style={styles.emoji}>👨‍🏫</Text>
        <Text style={styles.cardTitle}>Mentor</Text>
        <Text style={styles.cardDescription}>
          Manage students and monitor their activities.
        </Text>
        {selectedRole === 'Mentor' && (
          <Text style={styles.selectedText}>✓ Selected</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={continueToDashboard}
      >
        <Text style={styles.buttonText}>Continue →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FF',
    justifyContent: 'center',
    padding: 22,
  },
  logo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263B80',
    textAlign: 'center',
    letterSpacing: 3,
    marginBottom: 35,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#263B80',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#DCE4FF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  selectedCard: {
    borderColor: '#263B80',
    backgroundColor: '#E9EEFF',
  },
  emoji: {
    fontSize: 35,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B80',
  },
  cardDescription: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginTop: 7,
  },
  selectedText: {
    color: '#263B80',
    fontWeight: 'bold',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#263B80',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
import { useRouter } from 'expo-router';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>MY APP</Text>

        <Text style={styles.emoji}>✨</Text>

        <Text style={styles.title}>
          Welcome!
        </Text>

        <Text style={styles.subtitle}>
          Your journey starts here.
          Sign in or create an account to continue.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/task2/login')}
        >
          <Text style={styles.buttonText}>
            Get Started →
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        Welcome to a better experience!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  content: {
    width: '100%',
    alignItems: 'center',
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B80',
    marginBottom: 60,
    letterSpacing: 3,
  },
  emoji: {
    fontSize: 65,
    marginBottom: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#263B80',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 25,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#263B80',
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    color: '#888888',
    fontSize: 13,
  },
});
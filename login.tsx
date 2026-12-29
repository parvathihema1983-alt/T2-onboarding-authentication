import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter email and password.');
      return;
    }

    router.push('/task2/role');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>MY APP</Text>

      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>Login →</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push('/task2/register')}
      >
        <Text style={styles.footer}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FF',
    justifyContent: 'center',
    padding: 25,
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B80',
    textAlign: 'center',
    letterSpacing: 3,
    marginBottom: 55,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#263B80',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 35,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE4FF',
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    marginBottom: 18,
    color: '#222',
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
  footer: {
    color: '#263B80',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 14,
    fontWeight: '600',
  },
});
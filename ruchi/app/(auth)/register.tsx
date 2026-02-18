import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../constants/theme';
import { useAuction } from '../../services/AuctionContext';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuction();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Please fill in all fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password);
      router.dismiss();
    } catch (e: any) {
      Alert.alert('Registration failed', e.message ?? 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.closeBtn} onPress={() => router.dismiss()}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>

          <Text style={styles.wordmark}>RUCHI</Text>
          <Text style={styles.heading}>Create Account</Text>
          <Text style={styles.subtitle}>
            Join Nepal's finest art auction community
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>FULL NAME</Text>
            <TextInput
              style={styles.input}
              placeholder="Aarav Sharma"
              placeholderTextColor={Colors.muted}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>EMAIL</Text>
            <TextInput
              style={styles.input}
              placeholder="your@email.com"
              placeholderTextColor={Colors.muted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>PASSWORD</Text>
            <TextInput
              style={styles.input}
              placeholder="Min. 6 characters"
              placeholderTextColor={Colors.muted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Text style={styles.label}>CONFIRM PASSWORD</Text>
            <TextInput
              style={[styles.input, confirm.length > 0 && confirm !== password && styles.inputError]}
              placeholder="Re-enter password"
              placeholderTextColor={Colors.muted}
              secureTextEntry
              value={confirm}
              onChangeText={setConfirm}
            />

            <Text style={styles.terms}>
              By creating an account you agree to Ruchi's{' '}
              <Text style={{ color: Colors.gold }}>Terms of Service</Text> and{' '}
              <Text style={{ color: Colors.gold }}>Privacy Policy</Text>.
            </Text>

            <TouchableOpacity style={styles.registerBtn} onPress={handleRegister} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.registerBtnText}>CREATE ACCOUNT</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Already have an account?</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => {
              router.dismiss();
              setTimeout(() => router.push('/(auth)/login' as any), 300);
            }}
          >
            <Text style={styles.loginBtnText}>SIGN IN</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  container: { padding: Spacing.xl, paddingBottom: 40 },
  closeBtn: { alignSelf: 'flex-end' },
  closeText: { fontSize: 18, color: Colors.muted },
  wordmark: {
    fontSize: 28,
    letterSpacing: 10,
    fontFamily: 'Georgia',
    color: Colors.primary,
    textAlign: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  heading: {
    fontSize: 22,
    fontFamily: 'Georgia',
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    fontStyle: 'italic',
  },
  form: { gap: 4 },
  label: { fontSize: 10, letterSpacing: 2, color: Colors.muted, fontWeight: '600', marginTop: Spacing.sm, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: 16,
    color: Colors.primary,
    backgroundColor: Colors.background,
  },
  inputError: { borderColor: Colors.error },
  terms: { fontSize: 12, color: Colors.muted, lineHeight: 18, marginTop: Spacing.md, textAlign: 'center' },
  registerBtn: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  registerBtnText: { color: '#FFF', letterSpacing: 2, fontWeight: '700', fontSize: 14 },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: Spacing.xl,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { fontSize: 11, color: Colors.muted },
  loginBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
    padding: Spacing.md,
    alignItems: 'center',
  },
  loginBtnText: { color: Colors.primary, letterSpacing: 2, fontWeight: '700', fontSize: 13 },
});

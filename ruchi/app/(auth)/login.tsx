import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../constants/theme';
import { useAuction } from '../../services/AuctionContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuction();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      router.dismiss();
    } catch (e: any) {
      Alert.alert('Login failed', e.message ?? 'Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.dismiss()}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>

        <Text style={styles.wordmark}>RUCHI</Text>
        <Text style={styles.heading}>Sign In</Text>
        <Text style={styles.subtitle}>Welcome back to Nepal's finest art auction house</Text>

        <View style={styles.form}>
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
            placeholder="••••••••"
            placeholderTextColor={Colors.muted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.loginBtnText}>SIGN IN</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.forgotBtn}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>New to Ruchi?</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() => {
            router.dismiss();
            setTimeout(() => router.push('/(auth)/register' as any), 300);
          }}
        >
          <Text style={styles.registerBtnText}>CREATE AN ACCOUNT</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  container: { flex: 1, padding: Spacing.xl },
  closeBtn: { alignSelf: 'flex-end', padding: Spacing.sm },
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
  form: { gap: 6 },
  label: { fontSize: 10, letterSpacing: 2, color: Colors.muted, fontWeight: '600', marginBottom: 4, marginTop: Spacing.sm },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: 16,
    color: Colors.primary,
    backgroundColor: Colors.background,
  },
  loginBtn: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  loginBtnText: { color: '#FFF', letterSpacing: 2, fontWeight: '700', fontSize: 14 },
  forgotBtn: { alignItems: 'center', marginTop: Spacing.md },
  forgotText: { color: Colors.gold, fontSize: 13 },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: Spacing.xl,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { fontSize: 12, color: Colors.muted },
  registerBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
    padding: Spacing.md,
    alignItems: 'center',
  },
  registerBtnText: { color: Colors.primary, letterSpacing: 2, fontWeight: '700', fontSize: 13 },
});

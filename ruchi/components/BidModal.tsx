import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, Spacing } from '../constants/theme';
import { formatNPR } from '../utils/format';

interface Props {
  visible: boolean;
  currentBid: number;
  auctionTitle: string;
  onClose: () => void;
  onConfirm: (amount: number) => Promise<void>;
}

export default function BidModal({ visible, currentBid, auctionTitle, onClose, onConfirm }: Props) {
  const minBid = currentBid + 5000;
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const amount = parseInt(input.replace(/[^0-9]/g, ''), 10) || 0;
  const valid = amount >= minBid;

  const handleConfirm = async () => {
    if (!valid) return;
    setLoading(true);
    try {
      await onConfirm(amount);
      setInput('');
      onClose();
    } catch (e: any) {
      Alert.alert('Bid failed', e.message ?? 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const quickBids = [minBid, minBid + 10000, minBid + 25000, minBid + 50000];

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <Text style={styles.heading}>Place a Bid</Text>
          <Text style={styles.subtitle} numberOfLines={2}>{auctionTitle}</Text>

          <View style={styles.currentRow}>
            <Text style={styles.currentLabel}>CURRENT BID</Text>
            <Text style={styles.currentBid}>NPR {formatNPR(currentBid)}</Text>
          </View>

          <Text style={styles.fieldLabel}>YOUR BID (minimum NPR {formatNPR(minBid)})</Text>
          <TextInput
            style={[styles.input, !valid && input.length > 0 && styles.inputError]}
            placeholder={`NPR ${formatNPR(minBid)}`}
            placeholderTextColor={Colors.muted}
            keyboardType="numeric"
            value={input}
            onChangeText={setInput}
          />

          <Text style={styles.quickLabel}>QUICK SELECT</Text>
          <View style={styles.quickRow}>
            {quickBids.map((q) => (
              <TouchableOpacity
                key={q}
                style={[styles.quickBtn, amount === q && styles.quickBtnActive]}
                onPress={() => setInput(q.toString())}
              >
                <Text style={[styles.quickBtnText, amount === q && styles.quickBtnTextActive]}>
                  {formatNPR(q)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.confirmBtn, !valid && styles.confirmBtnDisabled]}
            onPress={handleConfirm}
            disabled={!valid || loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.confirmText}>
                BID NPR {valid ? formatNPR(amount) : '—'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

          <Text style={styles.disclaimer}>
            By placing a bid you agree to Ruchi's Conditions of Sale. All bids are binding.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: Colors.overlay,
  },
  sheet: {
    backgroundColor: Colors.surface,
    padding: Spacing.xl,
    paddingBottom: 40,
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.lg,
  },
  heading: {
    fontSize: 22,
    fontFamily: 'Georgia',
    color: Colors.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
    fontStyle: 'italic',
    marginBottom: Spacing.lg,
  },
  currentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    backgroundColor: Colors.background,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  currentLabel: { fontSize: 10, letterSpacing: 2, color: Colors.muted },
  currentBid: { fontSize: 22, fontFamily: 'Georgia', color: Colors.primary },
  fieldLabel: { fontSize: 10, letterSpacing: 1.5, color: Colors.muted, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: 18,
    fontFamily: 'Georgia',
    color: Colors.primary,
    marginBottom: Spacing.md,
  },
  inputError: { borderColor: Colors.error },
  quickLabel: { fontSize: 10, letterSpacing: 1.5, color: Colors.muted, marginBottom: 8 },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.lg },
  quickBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  quickBtnActive: { borderColor: Colors.primary, backgroundColor: Colors.primary },
  quickBtnText: { fontSize: 13, color: Colors.primary },
  quickBtnTextActive: { color: Colors.surface },
  confirmBtn: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  confirmBtnDisabled: { backgroundColor: Colors.muted },
  confirmText: { color: '#FFF', fontSize: 14, fontWeight: '700', letterSpacing: 2 },
  cancelBtn: { alignItems: 'center', padding: Spacing.sm },
  cancelText: { color: Colors.muted, fontSize: 14 },
  disclaimer: {
    fontSize: 10,
    color: Colors.muted,
    textAlign: 'center',
    marginTop: Spacing.md,
    lineHeight: 15,
  },
});

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

type AccountSettingsRowProps = {
  onPress?: () => void;
};

export function AccountSettingsRow({ onPress }: AccountSettingsRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Account setting"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <MaterialCommunityIcons name="account-circle-outline" size={22} color="#374151" />
      <Text style={styles.label}>Account setting</Text>
      <MaterialCommunityIcons name="square-edit-outline" size={20} color="#374151" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 22,
    paddingHorizontal: 25,
    shadowColor: '#172033',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  pressed: { opacity: 0.8 },
  label: { flex: 1, marginLeft: 4, color: '#374151', fontSize: 20, fontWeight: '400' },
});

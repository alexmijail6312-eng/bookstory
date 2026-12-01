import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

const menuItems: { label: string; icon: IconName }[] = [
  { label: 'Language', icon: 'translate' },
  { label: 'Feedback', icon: 'comment-text-outline' },
  { label: 'Rate us', icon: 'star-face' },
  { label: 'New Version', icon: 'arrow-up-circle-outline' },
];

export function SettingsMenu() {
  return (
    <View style={styles.card}>
      {menuItems.map(({ label, icon }, index) => (
        <Pressable
          key={label}
          accessibilityRole="button"
          style={({ pressed }) => [styles.row, index === menuItems.length - 1 && styles.lastRow, pressed && styles.pressed]}
        >
          <MaterialCommunityIcons name={icon} size={24} color="#374151" style={styles.leadingIcon} />
          <Text style={styles.label}>{label}</Text>
          <MaterialCommunityIcons name="chevron-right" size={18} color="#9ca3af" />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    shadowColor: '#172033',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  row: {
    height: 49,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  lastRow: { borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  pressed: { opacity: 0.72 },
  leadingIcon: { width: 31 },
  label: { flex: 1, marginLeft: 14, color: '#374151', fontSize: 20, fontWeight: '400' },
});

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

export function BottomNavigation() {
  return (
    <View style={styles.bar} accessibilityLabel="Navegación principal">
      <View style={styles.item} accessibilityLabel="Inicio">
        <MaterialCommunityIcons name="home-outline" size={38} color="#4b5563" />
      </View>
      <View style={styles.item} accessibilityLabel="Biblioteca">
        <MaterialCommunityIcons name="calendar-text-outline" size={38} color="#4b5563" />
      </View>
      <View style={styles.item} accessibilityLabel="Perfil">
        <MaterialCommunityIcons name="account" size={38} color="#2db76b" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    shadowColor: '#172033',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 10,
    zIndex: 20,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

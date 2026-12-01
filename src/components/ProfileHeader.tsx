import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

type ProfileHeaderProps = {
  name: string;
  email: string;
  notificationCount?: number;
};

export function ProfileHeader({ name, email, notificationCount = 0 }: ProfileHeaderProps) {
  return (
    <View style={styles.card}>
      <Image
        source={require('../../assets/profile-photo.png')}
        style={styles.avatar}
        resizeMode="cover"
        accessibilityLabel={`Foto de ${name}`}
      />
      <View style={styles.identity}>
        <Text numberOfLines={1} style={styles.name}>{name}</Text>
        <Text numberOfLines={1} style={styles.email}>{email}</Text>
      </View>
      <View style={styles.notification} accessibilityLabel={`${notificationCount} notificaciones`}>
        <MaterialCommunityIcons name="bell-outline" size={23} color="#374151" />
        {notificationCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{notificationCount > 9 ? '9+' : notificationCount}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 22,
    paddingHorizontal: 24,
    paddingVertical: 10,
    shadowColor: '#172033',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#eef0f3' },
  identity: { flex: 1, minWidth: 0, marginLeft: 18, marginRight: 10 },
  name: { color: '#374151', fontSize: 17, lineHeight: 21, fontWeight: '700' },
  email: { color: '#6b7280', fontSize: 12, lineHeight: 16, marginTop: 2 },
  notification: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#f8f8f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -1,
    right: -1,
    minWidth: 13,
    height: 13,
    borderRadius: 7,
    paddingHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f04449',
  },
  badgeText: { color: '#fff', fontSize: 8, lineHeight: 10, fontWeight: '700' },
});

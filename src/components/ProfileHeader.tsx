import { Image, StyleSheet, Text, View } from 'react-native';

type ProfileHeaderProps = {
  name: string;
  email: string;
  avatarUri: string;
  notificationCount?: number;
};

export function ProfileHeader({
  name,
  email,
  avatarUri,
  notificationCount = 0,
}: ProfileHeaderProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: avatarUri }} style={styles.avatar} accessibilityLabel={`Foto de ${name}`} />
      <View style={styles.identity}>
        <Text numberOfLines={1} style={styles.name}>{name}</Text>
        <Text numberOfLines={1} style={styles.email}>{email}</Text>
      </View>
      <View style={styles.notification} accessibilityLabel={`${notificationCount} notificaciones`}>
        <View style={styles.bell}>
          <View style={styles.bellBody} />
          <View style={styles.bellBase} />
        </View>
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
    minHeight: 132,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingVertical: 20,
    shadowColor: '#172033',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 3,
  },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#eef0f3' },
  identity: { flex: 1, marginLeft: 18, marginRight: 12 },
  name: { color: '#374151', fontSize: 22, fontWeight: '700' },
  email: { color: '#6b7280', fontSize: 15, marginTop: 4 },
  notification: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#f7f7f8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bell: { width: 32, height: 38, alignItems: 'center', justifyContent: 'flex-end' },
  bellBody: {
    width: 25,
    height: 28,
    borderWidth: 3,
    borderBottomWidth: 0,
    borderColor: '#374151',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  bellBase: { width: 32, height: 5, borderTopWidth: 3, borderColor: '#374151', borderRadius: 3, marginTop: 3 },
  badge: {
    position: 'absolute',
    top: -3,
    right: -2,
    minWidth: 21,
    height: 21,
    borderRadius: 11,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f04449',
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});

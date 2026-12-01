import { StatusBar } from 'expo-status-bar';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AccountSettingsRow } from './src/components/AccountSettingsRow';
import { BottomNavigation } from './src/components/BottomNavigation';
import { ProfileHeader } from './src/components/ProfileHeader';
import { SettingsMenu } from './src/components/SettingsMenu';

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ProfileHeader
          name="Sadek Hossen"
          email="sadekbranding@gmail.com"
          notificationCount={3}
        />
        <View style={styles.accountGap} />
        <AccountSettingsRow />
        <View style={styles.menuGap} />
        <SettingsMenu />
        <Pressable accessibilityRole="button" style={({ pressed }) => [styles.logout, pressed && styles.pressed]}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </ScrollView>
      <BottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f5f6' },
  content: { paddingHorizontal: 24, paddingTop: 37, paddingBottom: 100 },
  accountGap: { height: 40 },
  menuGap: { height: 12 },
  logout: {
    alignSelf: 'center',
    width: 112,
    height: 36,
    marginTop: 40,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f04449',
    shadowColor: '#202124',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  logoutText: { color: '#fff', fontSize: 19, fontWeight: '700' },
  pressed: { opacity: 0.8 },
});

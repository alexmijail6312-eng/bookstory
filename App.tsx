import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { ProfileHeader } from './src/components/ProfileHeader';

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <ProfileHeader
          name="Sadek Hossen"
          email="sadekbranding@gmail.com"
          avatarUri="https://i.pravatar.cc/160?img=12"
          notificationCount={3}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f5f6' },
  content: { paddingHorizontal: 20, paddingTop: 24 },
});

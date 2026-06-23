import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import DeputadosList from './src/pages/DeputadosList';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <DeputadosList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
});
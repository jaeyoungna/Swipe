import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import ListSwipeScreen from '../../src/screens/ListSwipeScreen';

export default function ListSwipeTab() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ListSwipeScreen />
    </SafeAreaView>
  );
}

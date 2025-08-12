import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import ExploreScreen from '../../src/screens/ExploreScreen';

export default function MeetingsTab() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ExploreScreen />
    </SafeAreaView>
  );
}

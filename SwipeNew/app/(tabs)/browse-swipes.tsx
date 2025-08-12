import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import BrowseSwipesScreen from '../../src/screens/BrowseSwipesScreen';

export default function BrowseSwipesTab() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <BrowseSwipesScreen />
    </SafeAreaView>
  );
}

import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import TransactionsScreen from '../../src/screens/TransactionsScreen';

export default function TransactionsTab() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TransactionsScreen />
    </SafeAreaView>
  );
}

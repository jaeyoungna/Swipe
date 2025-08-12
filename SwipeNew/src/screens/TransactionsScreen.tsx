import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { theme } from '../theme/theme';

const TransactionsScreen = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'purchases' | 'sales'>('all');

  const transactions = [
    {
      id: '1',
      type: 'purchase',
      amount: 7.50,
      diningHall: 'Main Dining Hall',
      date: 'Dec 15, 2024',
      time: '12:00 PM',
      counterparty: 'Sarah M.',
      status: 'completed',
    },
    {
      id: '2',
      type: 'sale',
      amount: 8.00,
      diningHall: 'Student Union',
      date: 'Dec 14, 2024',
      time: '6:30 PM',
      counterparty: 'Mike R.',
      status: 'completed',
    },
    {
      id: '3',
      type: 'purchase',
      amount: 6.50,
      diningHall: 'North Campus Dining',
      date: 'Dec 13, 2024',
      time: '7:00 PM',
      counterparty: 'Alex K.',
      status: 'completed',
    },
    {
      id: '4',
      type: 'sale',
      amount: 7.00,
      diningHall: 'South Campus Dining',
      date: 'Dec 12, 2024',
      time: '5:30 PM',
      counterparty: 'Emma L.',
      status: 'pending',
    },
  ];

  const filteredTransactions = transactions.filter(transaction => {
    if (selectedFilter === 'all') return true;
    return transaction.type === selectedFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return theme.colors.success;
      case 'pending': return theme.colors.warning;
      case 'cancelled': return theme.colors.error;
      default: return theme.colors.gray;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'pending': return 'Pending';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'purchase' ? '📥' : '📤';
  };

  const getTypeColor = (type: string) => {
    return type === 'purchase' ? theme.colors.success : theme.colors.primary;
  };

  const renderTransaction = ({ item }: { item: any }) => (
    <View style={styles.transactionCard}>
      <View style={styles.transactionHeader}>
        <View style={styles.typeContainer}>
          <Text style={styles.typeIcon}>{getTypeIcon(item.type)}</Text>
          <View style={styles.typeInfo}>
            <Text style={[styles.typeText, { color: getTypeColor(item.type) }]}>
              {item.type === 'purchase' ? 'Purchased' : 'Sold'}
            </Text>
            <Text style={styles.amount}>${item.amount}</Text>
          </View>
        </View>
        
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.transactionDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Dining Hall:</Text>
          <Text style={styles.detailValue}>{item.diningHall}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Date & Time:</Text>
          <Text style={styles.detailValue}>{item.date} at {item.time}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>
            {item.type === 'purchase' ? 'Seller:' : 'Buyer:'}
          </Text>
          <Text style={styles.detailValue}>{item.counterparty}</Text>
        </View>
      </View>
    </View>
  );

  const renderFilterButtons = () => (
    <View style={styles.filtersContainer}>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'all' && styles.selectedFilter,
        ]}
        onPress={() => setSelectedFilter('all')}
      >
        <Text style={[
          styles.filterText,
          selectedFilter === 'all' && styles.selectedFilterText,
        ]}>
          All
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'purchases' && styles.selectedFilter,
        ]}
        onPress={() => setSelectedFilter('purchases')}
      >
        <Text style={[
          styles.filterText,
          selectedFilter === 'purchases' && styles.selectedFilterText,
        ]}>
          Purchases
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'sales' && styles.selectedFilter,
        ]}
        onPress={() => setSelectedFilter('sales')}
      >
        <Text style={[
          styles.filterText,
          selectedFilter === 'sales' && styles.selectedFilterText,
        ]}>
          Sales
        </Text>
      </TouchableOpacity>
    </View>
  );

  const totalEarnings = transactions
    .filter(t => t.type === 'sale' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSpent = transactions
    .filter(t => t.type === 'purchase' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header with Back Button */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Transaction History</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Earnings</Text>
            <Text style={styles.summaryAmount}>${totalEarnings.toFixed(2)}</Text>
          </View>
          
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Spent</Text>
            <Text style={styles.summaryAmount}>${totalSpent.toFixed(2)}</Text>
          </View>
        </View>

        {/* Filters */}
        {renderFilterButtons()}

        {/* Transactions List */}
        <View style={styles.transactionsContainer}>
          <Text style={styles.sectionTitle}>
            {selectedFilter === 'all' ? 'All Transactions' : 
             selectedFilter === 'purchases' ? 'Purchases' : 'Sales'}
          </Text>
          
          <FlatList
            data={filteredTransactions}
            renderItem={renderTransaction}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        </View>

        {filteredTransactions.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No transactions found</Text>
            <Text style={styles.emptyStateSubtext}>
              {selectedFilter === 'all' ? 'Start buying and selling swipes to see your history here' :
               selectedFilter === 'purchases' ? 'You haven\'t purchased any swipes yet' :
               'You haven\'t sold any swipes yet'}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primary,
  },
  backButton: {
    padding: theme.spacing.sm,
  },
  backButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.white,
  },
  headerSpacer: {
    width: 60,
  },
  summaryContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    ...theme.shadows.small,
  },
  summaryLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  summaryAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  filterButton: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    flex: 1,
  },
  selectedFilter: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  selectedFilterText: {
    color: theme.colors.white,
  },
  transactionsContainer: {
    padding: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  transactionCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  typeIcon: {
    fontSize: 24,
  },
  typeInfo: {
    gap: theme.spacing.xs,
  },
  typeText: {
    fontSize: 16,
    fontWeight: '600',
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    color: theme.colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  transactionDetails: {
    gap: theme.spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: theme.colors.text,
    fontWeight: '400',
  },
  emptyState: {
    padding: theme.spacing.xl,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: theme.colors.textTertiary,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default TransactionsScreen;

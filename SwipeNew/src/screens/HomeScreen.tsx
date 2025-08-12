import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { theme } from '../theme/theme';
import ProfileMenu from '../components/ProfileMenu';

const HomeScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [stats, setStats] = useState({
    availableSwipes: 24,
    totalEarnings: 156.50,
    completedTransactions: 12,
  });

  const quickActions = [
    {
      title: 'Browse Swipes',
      subtitle: 'Find available meal passes',
      icon: '🍽️',
      action: () => router.push('/(tabs)/browse-swipes'),
      color: theme.colors.primary,
    },
    {
      title: 'List a Swipe',
      subtitle: 'Sell your guest pass',
      icon: '💰',
      action: () => router.push('/(tabs)/list-swipe'),
      color: theme.colors.secondary,
    },
    {
      title: 'My Transactions',
      subtitle: 'View your history',
      icon: '📊',
      action: () => router.push('/(tabs)/transactions'),
      color: theme.colors.info,
    },
  ];

  const recentListings = [
    {
      id: '1',
      diningHall: 'Main Dining Hall',
      time: '12:00 PM',
      price: 7.50,
      seller: 'Sarah M.',
      rating: 4.8,
    },
    {
      id: '2',
      diningHall: 'Student Union',
      time: '6:30 PM',
      price: 8.00,
      seller: 'Mike R.',
      rating: 4.9,
    },
    {
      id: '3',
      diningHall: 'North Campus Dining',
      time: '7:00 PM',
      price: 6.50,
      seller: 'Alex K.',
      rating: 4.7,
    },
  ];

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleProfileMenuPress = (action: string) => {
    switch (action) {
      case 'profile':
        // For now, just show an alert since profile page isn't implemented yet
        Alert.alert('Profile', 'Profile page will be implemented');
        break;
      case 'settings':
        Alert.alert('Settings', 'Settings page will be implemented');
        break;
      case 'payment':
        Alert.alert('Payment Info', 'Payment information will be implemented');
        break;
      case 'help':
        Alert.alert('Help & Support', 'Help center will be implemented');
        break;
      case 'logout':
        Alert.alert('Logout', 'User logged out successfully');
        break;
      default:
        break;
    }
  };

  const handleQuickAction = (action: () => void) => {
    try {
      action();
    } catch (error) {
      Alert.alert('Navigation Error', 'Unable to navigate to this screen');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Welcome back!</Text>
            <Text style={styles.headerSubtitle}>Ready to swipe?</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => setShowProfileMenu(true)}
          >
            <View style={styles.profileAvatar}>
              <Text style={styles.profileInitial}>J</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.availableSwipes}</Text>
            <Text style={styles.statLabel}>Available Swipes</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>${stats.totalEarnings}</Text>
            <Text style={styles.statLabel}>Total Earnings</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.completedTransactions}</Text>
            <Text style={styles.statLabel}>Transactions</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.quickActionCard, { backgroundColor: action.color }]}
                onPress={() => handleQuickAction(action.action)}
              >
                <Text style={styles.quickActionIcon}>{action.icon}</Text>
                <Text style={styles.quickActionTitle}>{action.title}</Text>
                <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Listings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Listings</Text>
            <TouchableOpacity onPress={() => handleQuickAction(() => router.push('/(tabs)/browse-swipes'))}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {recentListings.map((listing) => (
            <TouchableOpacity
              key={listing.id}
              style={styles.listingCard}
              onPress={() => handleQuickAction(() => router.push('/(tabs)/browse-swipes'))}
            >
              <View style={styles.listingHeader}>
                <View style={styles.listingInfo}>
                  <Text style={styles.diningHall}>{listing.diningHall}</Text>
                  <Text style={styles.listingTime}>⏰ {listing.time}</Text>
                </View>
                <View style={styles.listingPrice}>
                  <Text style={styles.price}>${listing.price}</Text>
                  <Text style={styles.originalPrice}>$15.00</Text>
                </View>
              </View>
              
              <View style={styles.listingFooter}>
                <Text style={styles.sellerInfo}>
                  Seller: {listing.seller} ⭐ {listing.rating}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Profile Menu */}
      <ProfileMenu
        visible={showProfileMenu}
        onClose={() => setShowProfileMenu(false)}
        onMenuItemPress={handleProfileMenuPress}
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primary,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.white,
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    color: theme.colors.white,
    opacity: 0.9,
  },
  profileButton: {
    padding: theme.spacing.sm,
  },
  profileAvatar: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    ...theme.shadows.small,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    padding: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
  },
  seeAllText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  quickActionCard: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    minHeight: 100,
    justifyContent: 'center',
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: theme.spacing.sm,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.white,
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  quickActionSubtitle: {
    fontSize: 11,
    color: theme.colors.white,
    textAlign: 'center',
    opacity: 0.9,
  },
  listingCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  listingInfo: {
    flex: 1,
  },
  diningHall: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  listingTime: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  listingPrice: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.success,
    marginBottom: theme.spacing.xs,
  },
  originalPrice: {
    fontSize: 12,
    color: theme.colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  listingFooter: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.lightGray,
    paddingTop: theme.spacing.sm,
  },
  sellerInfo: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
});

export default HomeScreen;

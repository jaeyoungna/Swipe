import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';
import { useNavigation } from '@react-navigation/native';
import ListingCard from '../components/ListingCard';
import FilterModal from '../components/FilterModal';

const MarketplaceScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    diningHall: '',
    priceRange: '',
    timeRange: '',
    socialOnly: false,
  });

  const [listings, setListings] = useState([
    {
      id: '1',
      diningHall: 'Main Dining Hall',
      time: '12:00 PM',
      date: 'Today',
      price: 7.50,
      originalPrice: 15.00,
      seller: {
        name: 'Sarah M.',
        rating: 4.8,
        totalTransactions: 23,
      },
      social: true,
      description: 'Guest pass available for lunch! Open to sitting together.',
      image: null,
    },
    {
      id: '2',
      diningHall: 'Student Union',
      time: '6:30 PM',
      date: 'Today',
      price: 8.00,
      originalPrice: 15.00,
      seller: {
        name: 'Mike R.',
        rating: 4.9,
        totalTransactions: 45,
      },
      social: false,
      description: 'Dinner guest pass. Great food and atmosphere!',
      image: null,
    },
    {
      id: '3',
      diningHall: 'North Campus Dining',
      time: '11:30 AM',
      date: 'Tomorrow',
      price: 6.50,
      originalPrice: 15.00,
      seller: {
        name: 'Emma L.',
        rating: 4.7,
        totalTransactions: 12,
      },
      social: true,
      description: 'Early lunch pass. Love meeting new people!',
      image: null,
    },
    {
      id: '4',
      diningHall: 'South Quad',
      time: '7:00 PM',
      date: 'Tomorrow',
      price: 9.00,
      originalPrice: 15.00,
      seller: {
        name: 'Alex K.',
        rating: 4.6,
        totalTransactions: 31,
      },
      social: false,
      description: 'Evening meal pass available.',
      image: null,
    },
  ]);

  const diningHalls = [
    'All Locations',
    'Main Dining Hall',
    'Student Union',
    'North Campus Dining',
    'South Quad',
    'East Commons',
    'West Hall',
  ];

  const priceRanges = [
    'Any Price',
    'Under $5',
    '$5 - $7',
    '$7 - $9',
    '$9 - $11',
    'Over $11',
  ];

  const timeRanges = [
    'Any Time',
    'Breakfast (7-10 AM)',
    'Lunch (11 AM-2 PM)',
    'Dinner (5-8 PM)',
    'Late Night (8-11 PM)',
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    // TODO: Fetch fresh data
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleFilterApply = (filters: any) => {
    setActiveFilters(filters);
    setShowFilters(false);
    // TODO: Apply filters to listings
  };

  const handleListingPress = (listing: any) => {
    navigation.navigate('ListingDetail', { listing });
  };

  const renderListing = ({ item }: { item: any }) => (
    <ListingCard
      listing={item}
      onPress={() => handleListingPress(item)}
    />
  );

  const getFilterSummary = () => {
    const activeFilterCount = Object.values(activeFilters).filter(
      (filter) => filter !== '' && filter !== false
    ).length;
    return activeFilterCount > 0 ? `Filters (${activeFilterCount})` : 'Filters';
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Browse Swipes</Text>
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => navigation.navigate('CreateListing')}
        >
          <Text style={styles.createButtonText}>+ List</Text>
        </TouchableOpacity>
      </View>

      {/* Search and Filters */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search dining halls, times..."
            placeholderTextColor={theme.colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilters(true)}
        >
          <Text style={styles.filterButtonText}>{getFilterSummary()}</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.quickFiltersContainer}
        contentContainerStyle={styles.quickFiltersContent}
      >
        <TouchableOpacity
          style={[
            styles.quickFilterChip,
            activeFilters.socialOnly && styles.quickFilterChipActive,
          ]}
          onPress={() => setActiveFilters({
            ...activeFilters,
            socialOnly: !activeFilters.socialOnly,
          })}
        >
          <Text style={[
            styles.quickFilterText,
            activeFilters.socialOnly && styles.quickFilterTextActive,
          ]}>
            👥 Social Only
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.quickFilterChip,
            activeFilters.priceRange === 'Under $5' && styles.quickFilterChipActive,
          ]}
          onPress={() => setActiveFilters({
            ...activeFilters,
            priceRange: activeFilters.priceRange === 'Under $5' ? '' : 'Under $5',
          })}
        >
          <Text style={[
            styles.quickFilterText,
            activeFilters.priceRange === 'Under $5' && styles.quickFilterTextActive,
          ]}>
            💰 Under $5
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.quickFilterChip,
            activeFilters.timeRange === 'Lunch (11 AM-2 PM)' && styles.quickFilterChipActive,
          ]}
          onPress={() => setActiveFilters({
            ...activeFilters,
            timeRange: activeFilters.timeRange === 'Lunch (11 AM-2 PM)' ? '' : 'Lunch (11 AM-2 PM)',
          })}
        >
          <Text style={[
            styles.quickFilterText,
            activeFilters.timeRange === 'Lunch (11 AM-2 PM)' && styles.quickFilterTextActive,
          ]}>
            🍽️ Lunch
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Listings */}
      <FlatList
        data={listings}
        renderItem={renderListing}
        keyExtractor={(item) => item.id}
        style={styles.listingsList}
        contentContainerStyle={styles.listingsContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Filter Modal */}
      <FilterModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        onApply={handleFilterApply}
        activeFilters={activeFilters}
        diningHalls={diningHalls}
        priceRanges={priceRanges}
        timeRanges={timeRanges}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  createButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  createButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    gap: theme.spacing.md,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.text,
  },
  filterButton: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    justifyContent: 'center',
  },
  filterButtonText: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  quickFiltersContainer: {
    marginBottom: theme.spacing.md,
  },
  quickFiltersContent: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  quickFilterChip: {
    backgroundColor: theme.colors.white,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
  },
  quickFilterChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  quickFilterText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  quickFilterTextActive: {
    color: theme.colors.white,
  },
  listingsList: {
    flex: 1,
  },
  listingsContent: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
});

export default MarketplaceScreen;

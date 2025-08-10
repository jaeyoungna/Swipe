import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
  activeFilters: {
    diningHall: string;
    priceRange: string;
    timeRange: string;
    socialOnly: boolean;
  };
  diningHalls: string[];
  priceRanges: string[];
  timeRanges: string[];
}

const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  onApply,
  activeFilters,
  diningHalls,
  priceRanges,
  timeRanges,
}) => {
  const [filters, setFilters] = useState(activeFilters);

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    onApply(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      diningHall: '',
      priceRange: '',
      timeRange: '',
      socialOnly: false,
    };
    setFilters(resetFilters);
  };

  const isFilterActive = () => {
    return Object.values(filters).some(
      (filter) => filter !== '' && filter !== false
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>Cancel</Text>
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>Filters</Text>
          
          <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Dining Hall Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Dining Hall</Text>
            <View style={styles.optionsContainer}>
              {diningHalls.map((hall) => (
                <TouchableOpacity
                  key={hall}
                  style={[
                    styles.optionChip,
                    filters.diningHall === hall && styles.optionChipActive,
                  ]}
                  onPress={() => handleFilterChange('diningHall', hall === 'All Locations' ? '' : hall)}
                >
                  <Text style={[
                    styles.optionChipText,
                    filters.diningHall === hall && styles.optionChipTextActive,
                  ]}>
                    {hall}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Price Range Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Price Range</Text>
            <View style={styles.optionsContainer}>
              {priceRanges.map((range) => (
                <TouchableOpacity
                  key={range}
                  style={[
                    styles.optionChip,
                    filters.priceRange === range && styles.optionChipActive,
                  ]}
                  onPress={() => handleFilterChange('priceRange', range === 'Any Price' ? '' : range)}
                >
                  <Text style={[
                    styles.optionChipText,
                    filters.priceRange === range && styles.optionChipTextActive,
                  ]}>
                    {range}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Time Range Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Time Range</Text>
            <View style={styles.optionsContainer}>
              {timeRanges.map((range) => (
                <TouchableOpacity
                  key={range}
                  style={[
                    styles.optionChip,
                    filters.timeRange === range && styles.optionChipActive,
                  ]}
                  onPress={() => handleFilterChange('timeRange', range === 'Any Time' ? '' : range)}
                >
                  <Text style={[
                    styles.optionChipText,
                    filters.timeRange === range && styles.optionChipTextActive,
                  ]}>
                    {range}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Social Filter */}
          <View style={styles.filterSection}>
            <View style={styles.switchContainer}>
              <View style={styles.switchLabelContainer}>
                <Text style={styles.switchLabel}>Social Dining Only</Text>
                <Text style={styles.switchDescription}>
                  Show only listings where sellers are open to sitting together
                </Text>
              </View>
              <Switch
                value={filters.socialOnly}
                onValueChange={(value) => handleFilterChange('socialOnly', value)}
                trackColor={{
                  false: theme.colors.lightGray,
                  true: theme.colors.primary,
                }}
                thumbColor={theme.colors.white}
              />
            </View>
          </View>

          {/* Active Filters Summary */}
          {isFilterActive() && (
            <View style={styles.activeFiltersSection}>
              <Text style={styles.activeFiltersTitle}>Active Filters:</Text>
              <View style={styles.activeFiltersList}>
                {filters.diningHall && (
                  <View style={styles.activeFilterTag}>
                    <Text style={styles.activeFilterText}>
                      📍 {filters.diningHall}
                    </Text>
                  </View>
                )}
                {filters.priceRange && (
                  <View style={styles.activeFilterTag}>
                    <Text style={styles.activeFilterText}>
                      💰 {filters.priceRange}
                    </Text>
                  </View>
                )}
                {filters.timeRange && (
                  <View style={styles.activeFilterTag}>
                    <Text style={styles.activeFilterText}>
                      🕐 {filters.timeRange}
                    </Text>
                  </View>
                )}
                {filters.socialOnly && (
                  <View style={styles.activeFilterTag}>
                    <Text style={styles.activeFilterText}>
                      👥 Social Only
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}
        </ScrollView>

        {/* Apply Button */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.applyButton,
              !isFilterActive() && styles.applyButtonDisabled,
            ]}
            onPress={handleApply}
            disabled={!isFilterActive()}
          >
            <Text style={styles.applyButtonText}>
              Apply Filters
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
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
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightGray,
  },
  closeButton: {
    padding: theme.spacing.sm,
  },
  closeButtonText: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
  },
  resetButton: {
    padding: theme.spacing.sm,
  },
  resetButtonText: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  filterSection: {
    marginBottom: theme.spacing.xl,
  },
  filterSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  optionChip: {
    backgroundColor: theme.colors.white,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
  },
  optionChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  optionChipText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  optionChipTextActive: {
    color: theme.colors.white,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabelContainer: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  switchDescription: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  activeFiltersSection: {
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
  },
  activeFiltersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  activeFiltersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  activeFilterTag: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  activeFilterText: {
    color: theme.colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  footer: {
    padding: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.lightGray,
  },
  applyButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  applyButtonDisabled: {
    backgroundColor: theme.colors.lightGray,
  },
  applyButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default FilterModal;

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { theme } from '../theme/theme';

const ListSwipeScreen = () => {
  const [listingDetails, setListingDetails] = useState({
    diningHall: '',
    date: '',
    time: '',
    price: '',
    description: '',
    isSocial: false,
  });

  const [selectedDiningHall, setSelectedDiningHall] = useState('');

  const diningHalls = [
    'Main Dining Hall',
    'Student Union',
    'North Campus Dining',
    'South Campus Dining',
    'East Campus Dining',
    'West Campus Dining',
  ];

  const createListing = () => {
    if (!listingDetails.diningHall || !listingDetails.date || !listingDetails.time || !listingDetails.price) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    Alert.alert(
      'Listing Created!',
      `Your swipe has been listed for $${listingDetails.price} at ${listingDetails.diningHall}`,
      [
        {
          text: 'OK',
          onPress: () => {
            setListingDetails({
              diningHall: '',
              date: '',
              time: '',
              price: '',
              description: '',
              isSocial: false,
            });
            setSelectedDiningHall('');
          },
        },
      ]
    );
  };

  const renderDiningHallSelector = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Select Dining Hall</Text>
      <View style={styles.diningHallsGrid}>
        {diningHalls.map((hall) => (
          <TouchableOpacity
            key={hall}
            style={[
              styles.diningHallOption,
              selectedDiningHall === hall && styles.selectedDiningHall,
            ]}
            onPress={() => {
              setSelectedDiningHall(hall);
              setListingDetails({ ...listingDetails, diningHall: hall });
            }}
          >
            <Text
              style={[
                styles.diningHallText,
                selectedDiningHall === hall && styles.selectedDiningHallText,
              ]}
            >
              {hall}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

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
          <Text style={styles.headerTitle}>List a Swipe</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Dining Hall Selection */}
        {renderDiningHallSelector()}

        {/* Listing Form */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Listing Details</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Date</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Today, Tomorrow, Dec 15"
              value={listingDetails.date}
              onChangeText={(text) => setListingDetails({...listingDetails, date: text})}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Time</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 12:00 PM, 6:30 PM"
              value={listingDetails.time}
              onChangeText={(text) => setListingDetails({...listingDetails, time: text})}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Price ($)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 7.50"
              value={listingDetails.price}
              onChangeText={(text) => setListingDetails({...listingDetails, price: text})}
              keyboardType="numeric"
            />
            <Text style={styles.priceHint}>Original price: $15.00</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Description (Optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Add any details about your listing..."
              value={listingDetails.description}
              onChangeText={(text) => setListingDetails({...listingDetails, description: text})}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Social Dining</Text>
            <Text style={styles.switchDescription}>Meet new people while sharing meals</Text>
            <View style={styles.switchRow}>
              <Switch
                value={listingDetails.isSocial}
                onValueChange={(value) => setListingDetails({...listingDetails, isSocial: value})}
                trackColor={{ false: theme.colors.lightGray, true: theme.colors.primary }}
                thumbColor={theme.colors.white}
              />
              <Text style={styles.switchText}>
                {listingDetails.isSocial ? 'Yes' : 'No'}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.createButton}
            onPress={createListing}
          >
            <Text style={styles.createButtonText}>Create Listing</Text>
          </TouchableOpacity>
        </View>

        {/* Tips Section */}
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Listing Tips</Text>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              • Set competitive prices to attract buyers quickly
            </Text>
          </View>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              • Enable social dining to meet new people
            </Text>
          </View>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              • Be specific about meeting times and locations
            </Text>
          </View>
        </View>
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
  section: {
    padding: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  diningHallsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  diningHallOption: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    minWidth: '45%',
  },
  selectedDiningHall: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  diningHallText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  selectedDiningHallText: {
    color: theme.colors.white,
  },
  formContainer: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.small,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  inputGroup: {
    marginBottom: theme.spacing.md,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.md,
    fontSize: 16,
    backgroundColor: theme.colors.background,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  priceHint: {
    fontSize: 12,
    color: theme.colors.textTertiary,
    marginTop: theme.spacing.xs,
    fontStyle: 'italic',
  },
  switchContainer: {
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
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
    marginBottom: theme.spacing.md,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  switchText: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
  },
  createButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  createButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  tipsContainer: {
    padding: theme.spacing.lg,
  },
  tipsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  tipCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.info,
  },
  tipText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
});

export default ListSwipeScreen;

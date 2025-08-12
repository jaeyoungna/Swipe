import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { theme } from '../theme/theme';
import PhotoPicker from '../components/PhotoPicker';

interface SwipeListing {
  id: string;
  diningHall: string;
  time: string;
  price: number;
  seller: {
    name: string;
    rating: number;
  };
  social: boolean;
  description?: string;
}

const BrowseSwipesScreen = () => {
  const [swipes, setSwipes] = useState<SwipeListing[]>([
    {
      id: '1',
      diningHall: 'Main Dining Hall',
      time: '12:00 PM',
      price: 7.50,
      seller: {
        name: 'Sarah M.',
        rating: 4.8,
      },
      social: true,
      description: 'Looking for someone to join for lunch!',
    },
    {
      id: '2',
      diningHall: 'Student Union',
      time: '6:30 PM',
      price: 8.00,
      seller: {
        name: 'Mike R.',
        rating: 4.9,
      },
      social: false,
    },
    {
      id: '3',
      diningHall: 'North Campus Dining',
      time: '7:00 PM',
      price: 6.50,
      seller: {
        name: 'Alex K.',
        rating: 4.7,
      },
      social: true,
      description: 'Dinner buddy needed!',
    },
  ]);

  const [selectedSwipe, setSelectedSwipe] = useState<SwipeListing | null>(null);
  const [showMeetingForm, setShowMeetingForm] = useState(false);
  const [meetingDetails, setMeetingDetails] = useState({
    meetingTime: '',
    meetingLocation: '',
    hostPhoto: '',
  });

  const selectSwipe = (swipe: SwipeListing) => {
    setSelectedSwipe(swipe);
    setShowMeetingForm(true);
  };

  const scheduleMeeting = () => {
    if (!meetingDetails.meetingTime || !meetingDetails.meetingLocation) {
      Alert.alert('Missing Information', 'Please fill in meeting time and location');
      return;
    }

    Alert.alert(
      'Meeting Scheduled!',
      `Meeting scheduled with ${selectedSwipe?.seller.name} at ${meetingDetails.meetingLocation} at ${meetingDetails.meetingTime}`,
      [
        {
          text: 'OK',
          onPress: () => {
            setShowMeetingForm(false);
            setSelectedSwipe(null);
            setMeetingDetails({ meetingTime: '', meetingLocation: '', hostPhoto: '' });
          },
        },
      ]
    );
  };

  const renderSwipeCard = (swipe: SwipeListing) => (
    <TouchableOpacity
      key={swipe.id}
      style={styles.swipeCard}
      onPress={() => selectSwipe(swipe)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.diningInfo}>
          <Text style={styles.diningHall}>{swipe.diningHall}</Text>
          <Text style={styles.time}>⏰ {swipe.time}</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${swipe.price}</Text>
          <Text style={styles.originalPrice}>$15.00</Text>
        </View>
      </View>

      <View style={styles.sellerInfo}>
        <View style={styles.sellerDetails}>
          <Text style={styles.sellerName}>Seller: {swipe.seller.name}</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.starIcon}>⭐</Text>
            <Text style={styles.rating}>{swipe.seller.rating}</Text>
          </View>
        </View>
        
        {swipe.social && (
          <View style={styles.socialBadge}>
            <Text style={styles.socialIcon}>👥</Text>
            <Text style={styles.socialText}>Social</Text>
          </View>
        )}
      </View>

      {swipe.description && (
        <Text style={styles.description}>{swipe.description}</Text>
      )}

      <View style={styles.cardFooter}>
        <Text style={styles.tapToSelect}>Tap to select and coordinate meeting</Text>
      </View>
    </TouchableOpacity>
  );

  const renderMeetingForm = () => (
    <View style={styles.meetingFormOverlay}>
      <View style={styles.meetingForm}>
        <Text style={styles.formTitle}>Coordinate Meeting with {selectedSwipe?.seller.name}</Text>
        
        <View style={styles.swipeSummary}>
          <Text style={styles.summaryText}>
            {selectedSwipe?.diningHall} • {selectedSwipe?.time} • ${selectedSwipe?.price}
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Meeting Time (e.g., 12:15 PM)"
          value={meetingDetails.meetingTime}
          onChangeText={(text) => setMeetingDetails({...meetingDetails, meetingTime: text})}
        />

        <TextInput
          style={styles.input}
          placeholder="Meeting Location (e.g., Main Dining Hall Entrance)"
          value={meetingDetails.meetingLocation}
          onChangeText={(text) => setMeetingDetails({...meetingDetails, meetingLocation: text})}
        />

        <View style={styles.photoSection}>
          <Text style={styles.photoLabel}>Your Photo (Optional)</Text>
          <PhotoPicker
            label=""
            currentPhoto={meetingDetails.hostPhoto}
            onPhotoSelected={(photoUri) => setMeetingDetails({...meetingDetails, hostPhoto: photoUri})}
            size="small"
          />
        </View>

        <View style={styles.formButtons}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => {
              setShowMeetingForm(false);
              setSelectedSwipe(null);
              setMeetingDetails({ meetingTime: '', meetingLocation: '', hostPhoto: '' });
            }}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, styles.scheduleButton]}
            onPress={scheduleMeeting}
          >
            <Text style={styles.scheduleButtonText}>Schedule Meeting</Text>
          </TouchableOpacity>
        </View>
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
          <Text style={styles.headerTitle}>Browse Swipes</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by dining hall, time, or price..."
            placeholderTextColor={theme.colors.textSecondary}
          />
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Social</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Price</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Time</Text>
          </TouchableOpacity>
        </View>

        {/* Swipes List */}
        <View style={styles.swipesContainer}>
          <Text style={styles.sectionTitle}>Available Swipes</Text>
          {swipes.map(renderSwipeCard)}
        </View>
      </ScrollView>

      {/* Meeting Form Overlay */}
      {showMeetingForm && renderMeetingForm()}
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
  searchContainer: {
    padding: theme.spacing.lg,
  },
  searchInput: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    fontSize: 16,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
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
  },
  filterText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  swipesContainer: {
    padding: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  swipeCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  diningInfo: {
    flex: 1,
  },
  diningHall: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  time: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.success,
    marginBottom: theme.spacing.xs,
  },
  originalPrice: {
    fontSize: 12,
    color: theme.colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  sellerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sellerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  sellerName: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  starIcon: {
    fontSize: 12,
  },
  rating: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  socialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.social,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    gap: theme.spacing.xs,
  },
  socialIcon: {
    fontSize: 12,
  },
  socialText: {
    fontSize: 12,
    color: theme.colors.white,
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: theme.spacing.md,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.lightGray,
    paddingTop: theme.spacing.md,
    alignItems: 'center',
  },
  tapToSelect: {
    fontSize: 12,
    color: theme.colors.primary,
    fontStyle: 'italic',
  },
  meetingFormOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  meetingForm: {
    backgroundColor: theme.colors.white,
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    width: '90%',
    maxWidth: 400,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  swipeSummary: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    fontSize: 16,
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  photoLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  formButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  button: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.sm,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: theme.colors.lightGray,
  },
  cancelButtonText: {
    color: theme.colors.text,
    fontWeight: '500',
  },
  scheduleButton: {
    backgroundColor: theme.colors.primary,
  },
  scheduleButtonText: {
    color: theme.colors.white,
    fontWeight: '500',
  },
});

export default BrowseSwipesScreen;

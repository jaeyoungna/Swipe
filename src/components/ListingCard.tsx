import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { theme } from '../theme/theme';

interface ListingCardProps {
  listing: {
    id: string;
    diningHall: string;
    time: string;
    date: string;
    price: number;
    originalPrice: number;
    seller: {
      name: string;
      rating: number;
      totalTransactions: number;
    };
    social: boolean;
    description: string;
    image: string | null;
  };
  onPress: () => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, onPress }) => {
  const savings = listing.originalPrice - listing.price;
  const savingsPercentage = Math.round((savings / listing.originalPrice) * 100);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {/* Image Section */}
      <View style={styles.imageContainer}>
        {listing.image ? (
          <Image source={{ uri: listing.image }} style={styles.image} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderIcon}>🍽️</Text>
            <Text style={styles.placeholderText}>{listing.diningHall}</Text>
          </View>
        )}
        
        {/* Social Badge */}
        {listing.social && (
          <View style={styles.socialBadge}>
            <Text style={styles.socialIcon}>👥</Text>
            <Text style={styles.socialText}>Social</Text>
          </View>
        )}
        
        {/* Savings Badge */}
        <View style={styles.savingsBadge}>
          <Text style={styles.savingsText}>Save {savingsPercentage}%</Text>
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleSection}>
            <Text style={styles.diningHall}>{listing.diningHall}</Text>
            <Text style={styles.timeDate}>{listing.time} • {listing.date}</Text>
          </View>
          
          <View style={styles.priceSection}>
            <Text style={styles.price}>${listing.price}</Text>
            <Text style={styles.originalPrice}>${listing.originalPrice}</Text>
          </View>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {listing.description}
        </Text>

        <View style={styles.footer}>
          <View style={styles.sellerInfo}>
            <View style={styles.sellerAvatar}>
              <Text style={styles.sellerInitial}>
                {listing.seller.name.charAt(0)}
              </Text>
            </View>
            <View style={styles.sellerDetails}>
              <Text style={styles.sellerName}>{listing.seller.name}</Text>
              <View style={styles.ratingContainer}>
                <Text style={styles.starIcon}>⭐</Text>
                <Text style={styles.rating}>{listing.seller.rating}</Text>
                <Text style={styles.transactions}>
                  ({listing.seller.totalTransactions} transactions)
                </Text>
              </View>
            </View>
          </View>
          
          <View style={styles.actionButton}>
            <Text style={styles.actionButtonText}>View Details</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
    ...theme.shadows.medium,
  },
  imageContainer: {
    position: 'relative',
    height: 160,
    backgroundColor: theme.colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.lightGray,
  },
  placeholderIcon: {
    fontSize: 48,
    marginBottom: theme.spacing.sm,
  },
  placeholderText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  socialBadge: {
    position: 'absolute',
    top: theme.spacing.md,
    left: theme.spacing.md,
    backgroundColor: theme.colors.social,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  socialIcon: {
    fontSize: 12,
  },
  socialText: {
    fontSize: 12,
    color: theme.colors.white,
    fontWeight: '600',
  },
  savingsBadge: {
    position: 'absolute',
    top: theme.spacing.md,
    right: theme.spacing.md,
    backgroundColor: theme.colors.success,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  savingsText: {
    fontSize: 12,
    color: theme.colors.white,
    fontWeight: '600',
  },
  content: {
    padding: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  titleSection: {
    flex: 1,
  },
  diningHall: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  timeDate: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  priceSection: {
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
  description: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sellerAvatar: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  sellerInitial: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.white,
  },
  sellerDetails: {
    flex: 1,
  },
  sellerName: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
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
    fontWeight: '500',
    color: theme.colors.textSecondary,
  },
  transactions: {
    fontSize: 12,
    color: theme.colors.textTertiary,
  },
  actionButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  actionButtonText: {
    color: theme.colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ListingCard;

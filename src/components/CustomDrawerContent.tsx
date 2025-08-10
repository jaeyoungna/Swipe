import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { theme } from '../theme/theme';

interface CustomDrawerContentProps {
  navigation: any;
  state: any;
}

const CustomDrawerContent: React.FC<CustomDrawerContentProps> = ({
  navigation,
  state,
}) => {
  const menuItems = [
    {
      title: 'Home',
      icon: '🏠',
      route: 'MainTabs',
      screen: 'Home',
    },
    {
      title: 'Browse Swipes',
      icon: '🍽️',
      route: 'MainTabs',
      screen: 'Marketplace',
    },
    {
      title: 'My Profile',
      icon: '👤',
      route: 'MainTabs',
      screen: 'Profile',
    },
    {
      title: 'Transaction History',
      icon: '📊',
      route: 'TransactionHistory',
      screen: 'TransactionHistory',
    },
    {
      title: 'Settings',
      icon: '⚙️',
      route: 'Settings',
      screen: 'Settings',
    },
  ];

  const handleNavigation = (route: string, screen?: string) => {
    if (screen) {
      navigation.navigate(route, { screen });
    } else {
      navigation.navigate(route);
    }
    navigation.closeDrawer();
  };

  return (
    <DrawerContentScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Swipe</Text>
          <Text style={styles.tagline}>Share meals, make friends</Text>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.menuItem,
              state.index === index && styles.menuItemActive,
            ]}
            onPress={() => handleNavigation(item.route, item.screen)}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={[
              styles.menuTitle,
              state.index === index && styles.menuTitleActive,
            ]}>
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
        
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </View>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightGray,
    marginBottom: theme.spacing.lg,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  tagline: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
  },
  menuItemActive: {
    backgroundColor: theme.colors.primary,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: theme.spacing.md,
    width: 24,
    textAlign: 'center',
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
  },
  menuTitleActive: {
    color: theme.colors.white,
  },
  footer: {
    padding: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.lightGray,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.surface,
    marginBottom: theme.spacing.md,
  },
  logoutIcon: {
    fontSize: 18,
    marginRight: theme.spacing.md,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.error,
  },
  versionContainer: {
    alignItems: 'center',
  },
  versionText: {
    fontSize: 12,
    color: theme.colors.textTertiary,
  },
});

export default CustomDrawerContent;

import React from 'react';
import { Text } from 'react-native';

interface TabBarIconProps {
  route: string;
  focused: boolean;
  color: string;
  size: number;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ route, focused, color, size }) => {
  const getIcon = () => {
    switch (route) {
      case 'Home':
        return focused ? '🏠' : '🏠';
      case 'Marketplace':
        return focused ? '🍽️' : '🍽️';
      case 'Profile':
        return focused ? '👤' : '👤';
      default:
        return '📱';
    }
  };

  return (
    <Text style={{ fontSize: size, color }}>
      {getIcon()}
    </Text>
  );
};

export default TabBarIcon;

# Swipe App - Meeting Coordination Features

## Overview
The Swipe app now includes comprehensive in-person meeting coordination features to help pass holders and guests meet before approaching dining hall kiosks.

## Features Implemented

### 1. Meeting Scheduling
- **Schedule New Meetings**: Users can create meetings with guest name, time, and location
- **Meeting Management**: View all scheduled meetings with status tracking
- **Form Validation**: Ensures all required fields are filled before scheduling

### 2. Meeting Status Flow
- **Scheduled** → **Confirmed** → **Completed**
- Each status has distinct visual indicators and action buttons
- Status-based workflow guides users through the meeting process

### 3. Photo Recognition System
- **Host Photo Upload**: Pass holders can upload their photo for guest recognition
- **Guest Photo Upload**: Guests can upload photos for host recognition
- **Photo Management**: Edit or replace photos as needed
- **Camera Integration**: Take new photos or select from gallery

### 4. Smart Notifications
- **Meeting Scheduled**: Confirms meeting creation with reminder
- **Meeting Confirmed**: Notifies when both parties confirm
- **Guest Arrival**: Alerts when guest arrives at meeting location
- **Animated UI**: Smooth animations for better user experience

### 5. Meeting Tips & Guidance
- Pro tips for successful meetings
- Best practices for coordination
- Reminders about timing and photo uploads

## Technical Implementation

### Components Created
- `MeetingScreen.tsx` - Main meeting coordination interface
- `MeetingNotification.tsx` - Animated notification system
- `PhotoPicker.tsx` - Photo upload and management component

### Navigation
- New "Meetings" tab in the main navigation
- Integrated with existing tab structure
- Seamless navigation between home and meetings

### State Management
- React hooks for meeting data
- Local state for notifications
- Photo URI management

## How to Use

### For Pass Holders
1. Navigate to the "Meetings" tab
2. Tap "+ Schedule New Meeting"
3. Fill in guest name, meeting time, and location
4. Upload your photo for recognition
5. Share meeting details with your guest
6. Confirm meeting when both parties arrive
7. Complete meeting after using the guest pass

### For Guests
1. Receive meeting details from pass holder
2. Upload your photo for recognition
3. Arrive at the specified location and time
4. Confirm arrival in the app
5. Meet the pass holder and proceed to kiosk

## Mobile Preview Testing

### Current Status
- ✅ Expo server running on port 8081 (fixed from 8082)
- ✅ Web version working at localhost:8081
- ✅ Mobile preview should work with Expo Go app

### Testing Steps
1. Ensure Expo server is running: `npx expo start`
2. Open Expo Go app on your phone
3. Scan the QR code displayed in the terminal
4. The app should load with the new meeting features

### Troubleshooting Mobile Preview
- Check that your phone and computer are on the same WiFi network
- Ensure port 8081 is not blocked by firewall
- Try using the IP address shown in the terminal (e.g., exp://192.168.1.157:8081)

## Future Enhancements
- Push notifications for meeting reminders
- Real-time location sharing
- Meeting history and analytics
- Integration with dining hall schedules
- Guest verification system

## Dependencies Added
- `expo-image-picker` - For photo capture and selection
- Enhanced theme system for consistent styling
- Animated components for better UX

## File Structure
```
src/
├── screens/
│   └── MeetingScreen.tsx
├── components/
│   ├── MeetingNotification.tsx
│   └── PhotoPicker.tsx
└── theme/
    └── theme.ts

app/(tabs)/
├── index.tsx (Home with meeting quick action)
├── meetings.tsx (New meetings tab)
└── _layout.tsx (Updated with meetings tab)
```

The meeting coordination system is now fully integrated into the Swipe app, providing a seamless experience for coordinating in-person meetings between pass holders and guests.

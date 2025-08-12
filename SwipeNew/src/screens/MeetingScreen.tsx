import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';
import MeetingNotification from '../components/MeetingNotification';
import PhotoPicker from '../components/PhotoPicker';

interface MeetingDetails {
  id: string;
  guestName: string;
  meetingTime: string;
  meetingLocation: string;
  guestPhoto?: string;
  hostPhoto?: string;
  status: 'scheduled' | 'confirmed' | 'completed';
}

const MeetingScreen = () => {
  const [meetings, setMeetings] = useState<MeetingDetails[]>([
    {
      id: '1',
      guestName: 'Alex Johnson',
      meetingTime: '12:30 PM',
      meetingLocation: 'Main Dining Hall Entrance',
      status: 'scheduled',
    },
    {
      id: '2',
      guestName: 'Sarah Chen',
      meetingTime: '6:00 PM',
      meetingLocation: 'Student Union Lobby',
      status: 'confirmed',
    },
  ]);

  const [showNewMeeting, setShowNewMeeting] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    guestName: '',
    meetingTime: '',
    meetingLocation: '',
  });

  // Notification states
  const [showReminder, setShowReminder] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showArrival, setShowArrival] = useState(false);

  const scheduleMeeting = () => {
    if (!newMeeting.guestName || !newMeeting.meetingTime || !newMeeting.meetingLocation) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    const meeting: MeetingDetails = {
      id: Date.now().toString(),
      guestName: newMeeting.guestName,
      meetingTime: newMeeting.meetingTime,
      meetingLocation: newMeeting.meetingLocation,
      status: 'scheduled',
    };

    setMeetings([...meetings, meeting]);
    setNewMeeting({ guestName: '', meetingTime: '', meetingLocation: '' });
    setShowNewMeeting(false);
    
    // Show reminder notification
    setShowReminder(true);
    setTimeout(() => setShowReminder(false), 5000);
    
    Alert.alert('Success', 'Meeting scheduled! Guest will receive a notification.');
  };

  const confirmMeeting = (meetingId: string) => {
    setMeetings(meetings.map(meeting => 
      meeting.id === meetingId 
        ? { ...meeting, status: 'confirmed' as const }
        : meeting
    ));
    
    // Show confirmation notification
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 5000);
    
    Alert.alert('Confirmed', 'Meeting confirmed! You can now proceed to the kiosk.');
  };

  const completeMeeting = (meetingId: string) => {
    setMeetings(meetings.map(meeting => 
      meeting.id === meetingId 
        ? { ...meeting, status: 'completed' as const }
        : meeting
    ));
    Alert.alert('Completed', 'Meeting completed! Guest pass has been used.');
  };

  const updatePhoto = (meetingId: string, photoType: 'host' | 'guest', photoUri: string) => {
    setMeetings(meetings.map(meeting => 
      meeting.id === meetingId 
        ? { 
            ...meeting, 
            [photoType === 'host' ? 'hostPhoto' : 'guestPhoto']: photoUri 
          }
        : meeting
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return theme.colors.warning;
      case 'confirmed': return theme.colors.info;
      case 'completed': return theme.colors.success;
      default: return theme.colors.gray;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled': return 'Scheduled';
      case 'confirmed': return 'Confirmed';
      case 'completed': return 'Completed';
      default: return 'Unknown';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Notifications */}
        <MeetingNotification
          type="reminder"
          title="Meeting Scheduled!"
          message="Your guest will receive a notification with meeting details."
          visible={showReminder}
          onDismiss={() => setShowReminder(false)}
        />

        <MeetingNotification
          type="confirmation"
          title="Meeting Confirmed!"
          message="Both parties have confirmed. You can proceed to the kiosk."
          visible={showConfirmation}
          onDismiss={() => setShowConfirmation(false)}
        />

        <MeetingNotification
          type="arrival"
          title="Guest Arrived!"
          message="Your guest has arrived at the meeting location."
          visible={showArrival}
          onAction={() => {
            setShowArrival(false);
            // Navigate to meeting confirmation
          }}
          onDismiss={() => setShowArrival(false)}
        />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Meeting Coordination</Text>
          <Text style={styles.headerSubtitle}>Coordinate with your guests</Text>
        </View>

        {/* New Meeting Button */}
        <TouchableOpacity
          style={styles.newMeetingButton}
          onPress={() => setShowNewMeeting(true)}
        >
          <Text style={styles.newMeetingButtonText}>+ Schedule New Meeting</Text>
        </TouchableOpacity>

        {/* New Meeting Form */}
        {showNewMeeting && (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Schedule New Meeting</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Guest Name"
              value={newMeeting.guestName}
              onChangeText={(text) => setNewMeeting({...newMeeting, guestName: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Meeting Time (e.g., 12:30 PM)"
              value={newMeeting.meetingTime}
              onChangeText={(text) => setNewMeeting({...newMeeting, meetingTime: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Meeting Location"
              value={newMeeting.meetingLocation}
              onChangeText={(text) => setNewMeeting({...newMeeting, meetingLocation: text})}
            />

            <View style={styles.formButtons}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => setShowNewMeeting(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.button, styles.scheduleButton]}
                onPress={scheduleMeeting}
              >
                <Text style={styles.scheduleButtonText}>Schedule</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Meetings List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Meetings</Text>
          
          {meetings.map((meeting) => (
            <View key={meeting.id} style={styles.meetingCard}>
              <View style={styles.meetingHeader}>
                <View style={styles.meetingInfo}>
                  <Text style={styles.guestName}>{meeting.guestName}</Text>
                  <Text style={styles.meetingTime}>⏰ {meeting.meetingTime}</Text>
                  <Text style={styles.meetingLocation}>📍 {meeting.meetingLocation}</Text>
                </View>
                
                <View style={styles.statusContainer}>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(meeting.status) }]}>
                    <Text style={styles.statusText}>{getStatusText(meeting.status)}</Text>
                  </View>
                </View>
              </View>

              {/* Action Buttons */}
              {meeting.status === 'scheduled' && (
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.confirmButton]}
                    onPress={() => confirmMeeting(meeting.id)}
                  >
                    <Text style={styles.actionButtonText}>Confirm Meeting</Text>
                  </TouchableOpacity>
                </View>
              )}

              {meeting.status === 'confirmed' && (
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.completeButton]}
                    onPress={() => completeMeeting(meeting.id)}
                  >
                    <Text style={styles.actionButtonText}>Complete Meeting</Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* Photo Upload Section */}
              <View style={styles.photoSection}>
                <Text style={styles.photoSectionTitle}>Recognition Photos</Text>
                <View style={styles.photoContainer}>
                  <PhotoPicker
                    label="Your Photo"
                    currentPhoto={meeting.hostPhoto}
                    onPhotoSelected={(photoUri) => updatePhoto(meeting.id, 'host', photoUri)}
                    size="medium"
                  />
                  
                  <PhotoPicker
                    label="Guest Photo"
                    currentPhoto={meeting.guestPhoto}
                    onPhotoSelected={(photoUri) => updatePhoto(meeting.id, 'guest', photoUri)}
                    size="medium"
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Tips Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 Meeting Tips</Text>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              • Arrive 5 minutes early to your meeting location
            </Text>
          </View>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              • Upload photos to help recognize each other
            </Text>
          </View>
          <View style={styles.tipCard}>
            <Text style={styles.tipText}>
              • Confirm meeting before approaching the kiosk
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
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primary,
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
  newMeetingButton: {
    backgroundColor: theme.colors.secondary,
    margin: theme.spacing.lg,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  newMeetingButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  formContainer: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.small,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    fontSize: 16,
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
  section: {
    padding: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  meetingCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  meetingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  meetingInfo: {
    flex: 1,
  },
  guestName: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  meetingTime: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  meetingLocation: {
    fontSize: 14,
    color: theme.colors.textSecondary,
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
  actionButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  actionButton: {
    flex: 1,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    alignItems: 'center',
  },
  confirmButton: {
    backgroundColor: theme.colors.info,
  },
  completeButton: {
    backgroundColor: theme.colors.success,
  },
  actionButtonText: {
    color: theme.colors.white,
    fontWeight: '500',
  },
  photoSection: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.lightGray,
    paddingTop: theme.spacing.md,
  },
  photoSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  photoContainer: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  photoItem: {
    flex: 1,
    alignItems: 'center',
  },
  photoLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  photoUpload: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    borderStyle: 'dashed',
  },
  photoUploadText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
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

export default MeetingScreen;

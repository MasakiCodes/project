# Chess Strava - Share Activity Feature

## Overview
The share activity feature allows users to post their chess activities (tournaments and training sessions) to the community feed. Users can share details about their chess journey and interact with other players' activities.

## Features

### Adding Activities
- **Activity Types**: Users can choose between "Tournament" and "Training" activities
- **Required Fields**: 
  - Activity title
  - Duration (format: "2h 30m" or "45m")
- **Optional Fields**:
  - Description (rounds, puzzles solved, etc.)
  - Result (for tournaments only, e.g., "1st place", "5/7 points")

### Activity Feed
- **Real-time Updates**: Activities appear immediately in the feed after posting
- **User Information**: Each activity shows the user's name, rating, and avatar
- **Activity Details**: Displays type, title, duration, description, and results
- **Interaction**: Users can like and comment on activities
- **Pull-to-Refresh**: Swipe down to refresh the feed

### Profile Integration
- **Personal Activities**: Users can view their own activities in their profile
- **User Profile**: Activities are linked to the user's profile information

## Technical Implementation

### Data Storage
- Activities are stored locally using AsyncStorage
- Each activity includes:
  - Unique ID
  - User information (name, avatar, rating)
  - Activity details (type, title, duration, description, result)
  - Interaction counts (likes, comments)
  - Timestamp

### Data Flow
1. User fills out activity form
2. Form validation ensures required fields are complete
3. Activity is saved to AsyncStorage
4. User is redirected to feed to see their activity
5. Feed automatically refreshes to show new activity

### Validation
- Duration format validation (e.g., "2h 30m", "45m")
- Required field validation
- User profile validation

## Usage

1. **Navigate to Add Tab**: Tap the "+" tab in the bottom navigation
2. **Select Activity Type**: Choose between Tournament or Training
3. **Fill in Details**: 
   - Enter activity title
   - Specify duration
   - Add description (optional)
   - Add result for tournaments (optional)
4. **Share Activity**: Tap "Share Activity" button
5. **View in Feed**: Activity appears in the main feed

## Future Enhancements
- Image uploads for activities
- Activity categories and tags
- Advanced filtering and search
- Real-time notifications
- Activity sharing to social media
- Achievement system integration 
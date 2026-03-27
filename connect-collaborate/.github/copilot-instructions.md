# Connect Collaborate - React Native Expo Project

## Project Overview
A React Native mobile application built with Expo for connecting, creating, and collaborating with others.

## Technology Stack
- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **UI Components**: Expo Vector Icons, React Navigation
- **Language**: JavaScript/TypeScript
- **Target Platform**: Android (iOS and Web also supported)

## Project Setup
- Created with Expo CLI (create-expo-app)
- Configured for Android development
- Features bottom-tab navigation
- Includes TypeScript support

## Running the Project

### Start Expo Development Server
```bash
npm start
```

### Run on Android
```bash
npm run android
```

### Run on iOS
```bash
npm run ios
```

### Run on Web
```bash
npm run web
```

## Linting
```bash
npm run lint
```

## Project Structure
- `app/` - Main application screens and routes
- `components/` - Reusable React components
- `constants/` - Application constants
- `hooks/` - Custom React hooks
- `assets/` - Images and other static assets
- `scripts/` - Utility scripts

## Key Dependencies
- expo@54.0.33
- expo-router@6.0.23
- react@19.1.0
- react-native
- @react-navigation/* (for navigation)

## Development Notes
- The project uses Expo Router for file-based routing
- TypeScript is configured for type safety
- ESLint is configured for code quality

## Next Steps
1. Customize screens in the `app/` directory
2. Add custom components in `components/`
3. Update navigation structure as needed
4. Implement features for connecting, creating, and collaborating

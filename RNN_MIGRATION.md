# React Native Navigation Migration

This project has been migrated from Expo Router to React Native Navigation (by Wix).

## Important Setup Steps

### 1. Stop the Current Expo Server
The old Expo Router server is still running. You need to stop it first:
- Press `Ctrl+C` in the terminal where `npx expo start` is running

### 2. Prebuild Native Projects
React Native Navigation requires native code. Run:
```bash
npx expo prebuild --clean
```

This will:
- Generate `ios/` and `android/` directories
- Configure React Native Navigation in native code
- Set up all necessary native dependencies

### 3. Install Dependencies (if not already done)
```bash
npm install
```

### 4. Start the App

#### For iOS (Mac only):
```bash
npx expo run:ios
```

#### For Android:
```bash
npx expo run:android
```

**Note:** You can no longer use `npx expo start` with Expo Go app, as React Native Navigation requires native code.

## Project Structure

```
src/
  screens/
    HomeScreen.tsx       - Home tab screen
    ExploreScreen.tsx    - Explore tab screen
    ModalScreen.tsx      - Modal presentation
  navigation/
    index.tsx            - Navigation configuration
index.js                 - App entry point
App.tsx                  - App wrapper
```

## Navigation Usage

### Opening a Modal
```typescript
import { Navigation } from 'react-native-navigation';

Navigation.showModal({
  stack: {
    children: [{
      component: {
        name: 'Modal'
      }
    }]
  }
});
```

### Dismissing a Modal
```typescript
Navigation.dismissModal(componentId);
```

## Key Changes from Expo Router

1. **File-based routing removed** - No more `app/(tabs)/` directory
2. **Navigation is code-based** - Configure in `src/navigation/index.tsx`
3. **componentId prop** - All screens receive a `componentId` prop
4. **Native builds required** - Must use `expo run:ios` or `expo run:android`

## Documentation

- [React Native Navigation Docs](https://wix.github.io/react-native-navigation)
- [Expo Prebuild Guide](https://docs.expo.dev/workflow/prebuild/)

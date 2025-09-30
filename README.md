# Cube Craze - React Native Mobile Game

A Block Blast-inspired puzzle game built with React Native and Expo. Place 4 random Tetris-style blocks on an 8x8 grid to clear rows and columns for points.

## 🎮 Game Features

- **5 Dynamic Themes**: Classic, Neon, Nature, Ocean, and Sunset
- **Strategic Gameplay**: Place 4 blocks to clear lines and score points
- **Smooth Animations**: 60fps animations with React Native Reanimated
- **Responsive Design**: Optimized for mobile devices
- **Local Storage**: High scores and settings persistence
- **Sound & Haptic Feedback**: Enhanced gaming experience

## 🚀 Quick Start

### Prerequisites

- Node.js 20.18.x or higher
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (for development)

### Installation

1. **Clone and setup**

   ```bash
   git clone <repository-url>
   cd CubeCraze
   npm install
   ```

2. **Install dependencies**

   ```bash
   # Core dependencies
   npm install expo@~53.0.0 react@19.0.0 react-native@0.79

   # Animation and gesture handling
   npm install react-native-reanimated@~3.15.0
   npm install react-native-gesture-handler@~2.18.0

   # Navigation
   npm install @react-navigation/native@^6.1.18
   npm install @react-navigation/stack@^6.4.0
   npx expo install react-native-screens react-native-safe-area-context

   # State management
   npm install react-redux@^9.1.0 @reduxjs/toolkit@^2.2.0

   # Storage and utilities
   npm install @react-native-async-storage/async-storage@1.24.0
   npm install expo-blur@~13.0.2 expo-haptics@~13.0.1
   npm install react-native-svg@15.6.0
   ```

3. **Start development server**

   ```bash
   npm start
   ```

4. **Run on device/simulator**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web (for testing)
   npm run web
   ```

## 📁 Project Structure

```
CubeCraze/
├── src/
│   ├── components/
│   │   ├── atoms/           # Basic UI components
│   │   │   ├── Button.js
│   │   │   ├── Text.js
│   │   │   └── Icon.js
│   │   ├── molecules/       # Composite components
│   │   │   ├── GameBlock.js
│   │   │   ├── GridCell.js
│   │   │   └── ScoreDisplay.js
│   │   └── organisms/       # Complex components
│   │       ├── GameBoard.js
│   │       ├── BlockSelector.js
│   │       └── PauseOverlay.js
│   ├── screens/             # App screens
│   │   ├── HomeScreen.js
│   │   ├── LoadingScreen.js
│   │   ├── GameScreen.js
│   │   ├── PauseScreen.js
│   │   └── SettingsScreen.js
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.js
│   ├── theme/               # Theming system
│   │   ├── ThemeContext.js
│   │   ├── colors.js
│   │   └── animations.js
│   ├── game/                # Game logic
│   │   ├── entities/
│   │   │   ├── Block.js
│   │   │   └── Grid.js
│   │   ├── systems/
│   │   │   ├── GameLogic.js
│   │   │   ├── BlockGenerator.js
│   │   │   └── ScoreSystem.js
│   │   └── constants/
│   │       └── gameConfig.js
│   ├── store/               # Redux state
│   │   ├── gameSlice.js
│   │   └── store.js
│   └── utils/               # Utilities
│       ├── storage.js
│       └── helpers.js
├── App.js                   # Main app component
├── package.json
├── app.json                # Expo configuration
├── metro.config.js         # Metro bundler config
└── babel.config.js         # Babel configuration
```

## 🎯 Game Mechanics

### Core Gameplay

- **8x8 Grid**: Strategic block placement area
- **4 Random Blocks**: Generated from 7 Tetris-style shapes (I, O, T, L, J, S, Z)
- **Line Clearing**: Complete rows or columns disappear
- **Scoring System**:
  - Block placement: 10 points
  - Single line: 100 points
  - Double line: 300 points
  - Triple+ line: 500-800+ points

### Block Shapes

1. **I-Block**: 4 cells in a line
2. **O-Block**: 2x2 square
3. **T-Block**: T-shaped piece
4. **L-Block**: L-shaped piece
5. **J-Block**: Reverse L-shaped piece
6. **S-Block**: S-shaped zigzag
7. **Z-Block**: Z-shaped zigzag

## 🎨 Themes

### Available Themes

1. **Classic** - Dark blue professional theme
2. **Neon** - High-contrast cyber aesthetic
3. **Nature** - Earth-tone forest colors
4. **Ocean** - Deep marine blues
5. **Sunset** - Warm orange and brown tones

Each theme includes:

- Background, surface, and accent colors
- 7 unique block colors
- Consistent text and UI styling
- Theme-aware animations

## 🔧 Technical Architecture

### Key Technologies

- **React Native 0.79** - Latest stable version
- **Expo SDK 53** - Development platform
- **React 19.0.0** - Latest React features
- **Redux Toolkit** - State management
- **React Native Reanimated** - Smooth animations
- **React Navigation 6** - Screen navigation
- **AsyncStorage** - Local data persistence

### Performance Optimizations

- Efficient re-renders with React.memo
- Optimized grid updates
- 60fps smooth animations
- Memory-efficient block generation
- Battery-conscious implementation

### State Management

The app uses Redux Toolkit with the following slices:

- **Game State**: Grid, blocks, score, game status
- **Settings**: Theme, sound, music, vibration preferences
- **UI State**: Loading, navigation, modal states

## 🛠️ Development

### Code Quality Standards

- Consistent component naming conventions
- Proper error handling throughout
- Clean, readable code structure
- Responsive design for different screen sizes
- Accessibility considerations

### Animation System

Built with React Native Reanimated featuring:

- Spring animations for interactive elements
- Timing animations for transitions
- Scale transforms for visual feedback
- Opacity changes for state transitions
- 200-400ms duration for optimal UX

### Storage System

Local persistence using AsyncStorage for:

- High scores
- User settings and preferences
- Selected theme
- Game progress (optional)

## 🧪 Testing

### Development Testing

```bash
# Test on iOS Simulator
npm run ios

# Test on Android Emulator
npm run android

# Test web version (limited functionality)
npm run web
```

### Features to Verify

- ✅ All 5 themes work with instant switching
- ✅ Navigation flows smoothly between screens
- ✅ 8x8 grid renders on all screen sizes
- ✅ Block generation creates 4 random pieces
- ✅ Drag and drop works with haptic feedback
- ✅ Line clearing algorithm detects rows/columns
- ✅ Scoring system calculates correctly
- ✅ Pause screen animations work smoothly
- ✅ Settings save and persist properly
- ✅ Game over detection functions correctly

## 📱 Deployment

### Building for Production

1. **Configure app.json**

   - Update bundle identifiers
   - Set appropriate icons and splash screens
   - Configure app store metadata

2. **Build with Expo**

   ```bash
   # iOS
   expo build:ios

   # Android
   expo build:android
   ```

3. **EAS Build (Recommended)**
   ```bash
   npm install -g @expo/cli
   expo login
   eas build --platform all
   ```

## 🔮 Future Phases

### Phase 2: Multiplayer & Social

- Real-time multiplayer gameplay
- Leaderboards and achievements
- Social sharing features
- Cloud save synchronization

### Phase 3: Monetization

- Advertisement integration
- In-app purchases
- Premium themes and content
- Analytics and user metrics

### Phase 4: Store Deployment

- App Store optimization
- Play Store deployment
- Marketing asset creation
- User feedback integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly on both iOS and Android
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Metro bundler issues**

   ```bash
   npx react-native start --reset-cache
   ```

2. **iOS build failures**

   ```bash
   cd ios && pod install && cd ..
   ```

3. **Android build issues**

   ```bash
   cd android && ./gradlew clean && cd ..
   ```

4. **Reanimated not working**
   - Ensure babel.config.js includes reanimated plugin
   - Restart Metro bundler after changes

### Performance Issues

- Check for memory leaks in animations
- Optimize re-renders with React.memo
- Use FlatList for large datasets
- Profile with Flipper or React DevTools

## 📞 Support

For technical issues or questions:

- Check the troubleshooting section above
- Review Expo documentation: https://docs.expo.dev/
- React Native docs: https://reactnative.dev/
- File an issue in the repository

---

**Built with ❤️ using React Native and Expo**

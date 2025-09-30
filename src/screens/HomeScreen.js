import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { useTheme } from "../theme/ThemeContext";
import CustomText from "../components/atoms/Text";
import Button from "../components/atoms/Button";
import Icon from "../components/atoms/Icon";

const { width, height } = Dimensions.get("window");

const HomeScreen = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  const handlePlay = () => {
    navigation.navigate("Game");
  };

  const handleSettings = () => {
    navigation.navigate("Settings");
  };

  const handleProfile = () => {
    // TODO: Implement profile screen
    console.log("Profile pressed");
  };

  const handleLeaderboard = () => {
    // TODO: Implement leaderboard screen
    console.log("Leaderboard pressed");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <Button
          onPress={handleSettings}
          style={[styles.settingsButton, { backgroundColor: theme.surface }]}
        >
          <Icon name="settings" size={24} color={theme.textPrimary} />
        </Button>
      </View>

      <View style={styles.content}>
        <CustomText style={[styles.title, { color: theme.textPrimary }]}>
          CUBE CRAZE
        </CustomText>

        <View style={styles.buttonContainer}>
          <Button
            onPress={handlePlay}
            style={[styles.playButton, { backgroundColor: theme.primary }]}
          >
            <CustomText
              style={[styles.playButtonText, { color: theme.onPrimary }]}
            >
              PLAY
            </CustomText>
          </Button>

          <View style={styles.secondaryButtons}>
            <Button
              onPress={handleProfile}
              style={[
                styles.secondaryButton,
                { backgroundColor: theme.surface },
              ]}
            >
              <CustomText
                style={[
                  styles.secondaryButtonText,
                  { color: theme.textPrimary },
                ]}
              >
                Profile
              </CustomText>
            </Button>

            <Button
              onPress={handleLeaderboard}
              style={[
                styles.secondaryButton,
                { backgroundColor: theme.surface },
              ]}
            >
              <CustomText
                style={[
                  styles.secondaryButtonText,
                  { color: theme.textPrimary },
                ]}
              >
                Leaderboard
              </CustomText>
            </Button>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingRight: 10,
    paddingTop: 10,
  },
  settingsButton: {
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 56,
    fontWeight: "bold",
    letterSpacing: 6,
    textAlign: "center",
    marginBottom: 80,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  playButton: {
    width: width * 0.7,
    paddingVertical: 15,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  playButtonText: {
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  secondaryButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: width * 0.7,
  },
  secondaryButton: {
    width: "45%",
    padding: 10,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default HomeScreen;

//Animated background try

// import React, { useEffect, useRef } from "react";
// import { View, StyleSheet, Dimensions, Animated } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useNavigation } from "@react-navigation/native";
// import Svg, { Rect } from "react-native-svg";

// import { useTheme } from "../theme/ThemeContext";
// import CustomText from "../components/atoms/Text";
// import Button from "../components/atoms/Button";
// import Icon from "../components/atoms/Icon";

// const { width, height } = Dimensions.get("window");

// const NUM_CUBES = 15; // how many cubes float in background

// const generateCubes = () =>
//   Array.from({ length: NUM_CUBES }).map(() => ({
//     x: Math.random() * width,
//     y: Math.random() * height,
//     size: 20 + Math.random() * 40,
//     speed: 4000 + Math.random() * 6000,
//   }));

// const HomeScreen = () => {
//   const navigation = useNavigation();
//   const { theme } = useTheme();

//   const cubes = useRef(generateCubes()).current;
//   const animations = useRef(cubes.map(() => new Animated.Value(0))).current;

//   useEffect(() => {
//     animations.forEach((anim, i) => {
//       const loop = () => {
//         anim.setValue(0);
//         Animated.timing(anim, {
//           toValue: 1,
//           duration: cubes[i].speed,
//           useNativeDriver: true,
//         }).start(() => loop());
//       };
//       loop();
//     });
//   }, []);

//   const handlePlay = () => navigation.navigate("Game");
//   const handleSettings = () => navigation.navigate("Settings");
//   const handleProfile = () => console.log("Profile pressed");
//   const handleLeaderboard = () => console.log("Leaderboard pressed");
//   const AnimatedRect = Animated.createAnimatedComponent(Rect);

//   return (
//     <SafeAreaView
//       style={[styles.container, { backgroundColor: theme.background }]}
//     >
//       {/* Background with animated cubes */}
//       <View style={StyleSheet.absoluteFill}>
//         <Svg height={height} width={width}>
//           {cubes.map((cube, i) => {
//             const translateY = animations[i].interpolate({
//               inputRange: [0, 1],
//               outputRange: [cube.y, -cube.size], // float upward
//             });
//             const translateX = animations[i].interpolate({
//               inputRange: [0, 1],
//               outputRange: [cube.x, cube.x + Math.sin(i) * 30], // slight horizontal drift
//             });
//             return (
//               <AnimatedRect
//                 key={i}
//                 x={cube.x}
//                 y={cube.y}
//                 width={cube.size}
//                 height={cube.size}
//                 stroke={theme.primary}
//                 strokeWidth={2}
//                 fill="none"
//                 style={{
//                   transform: [
//                     { translateX },
//                     { translateY },
//                     {
//                       rotate: animations[i].interpolate({
//                         inputRange: [0, 1],
//                         outputRange: ["0deg", "360deg"],
//                       }),
//                     },
//                   ],
//                   opacity: 0.25,
//                 }}
//               />
//             );
//           })}
//         </Svg>
//       </View>

//       {/* Header */}
//       <View style={styles.header}>
//         <Button
//           onPress={handleSettings}
//           style={[styles.settingsButton, { backgroundColor: theme.surface }]}
//         >
//           <Icon name="settings" size={24} color={theme.textPrimary} />
//         </Button>
//       </View>

//       {/* Main Content */}
//       <View style={styles.content}>
//         <CustomText style={[styles.title, { color: theme.textPrimary }]}>
//           CUBE CRAZE
//         </CustomText>

//         <View style={styles.buttonContainer}>
//           <Button
//             onPress={handlePlay}
//             style={[styles.playButton, { backgroundColor: theme.primary }]}
//           >
//             <CustomText
//               style={[styles.playButtonText, { color: theme.onPrimary }]}
//             >
//               PLAY
//             </CustomText>
//           </Button>

//           <View style={styles.secondaryButtons}>
//             <Button
//               onPress={handleProfile}
//               style={[
//                 styles.secondaryButton,
//                 { backgroundColor: theme.surface },
//               ]}
//             >
//               <CustomText
//                 style={[
//                   styles.secondaryButtonText,
//                   { color: theme.textPrimary },
//                 ]}
//               >
//                 Profile
//               </CustomText>
//             </Button>

//             <Button
//               onPress={handleLeaderboard}
//               style={[
//                 styles.secondaryButton,
//                 { backgroundColor: theme.surface },
//               ]}
//             >
//               <CustomText
//                 style={[
//                   styles.secondaryButtonText,
//                   { color: theme.textPrimary },
//                 ]}
//               >
//                 Leaderboard
//               </CustomText>
//             </Button>
//           </View>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   header: {
//     flexDirection: "row",
//     justifyContent: "flex-end",
//     paddingRight: 10,
//     paddingTop: 10,
//   },
//   settingsButton: {
//     borderRadius: 25,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 10,
//   },
//   content: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 20,
//   },
//   title: {
//     fontSize: 56,
//     fontWeight: "bold",
//     letterSpacing: 6,
//     textAlign: "center",
//     marginBottom: 80,
//   },
//   buttonContainer: { width: "100%", alignItems: "center" },
//   playButton: {
//     width: width * 0.7,
//     paddingVertical: 15,
//     borderRadius: 35,
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 40,
//     elevation: 5,
//   },
//   playButtonText: { fontSize: 24, fontWeight: "bold", letterSpacing: 2 },
//   secondaryButtons: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     width: width * 0.7,
//   },
//   secondaryButton: {
//     width: "45%",
//     padding: 10,
//     borderRadius: 25,
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 3,
//   },
//   secondaryButtonText: { fontSize: 16, fontWeight: "600" },
// });

// export default HomeScreen;

// import React from "react";
// import { View, StyleSheet } from "react-native";
// import { PanGestureHandler, State } from "react-native-gesture-handler";
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   useAnimatedGestureHandler,
//   withSpring,
//   runOnJS,
// } from "react-native-reanimated";

// import { useTheme } from "../../theme/ThemeContext";
// import GridCell from "./GridCell";

// const GameBlock = ({ block, onDrag, onDrop, style }) => {
//   const { theme } = useTheme();
//   const translateX = useSharedValue(0);
//   const translateY = useSharedValue(0);
//   const scale = useSharedValue(1);

//   const gestureHandler = useAnimatedGestureHandler({
//     onStart: (_, context) => {
//       context.startX = translateX.value;
//       context.startY = translateY.value;
//       scale.value = withSpring(1.1);
//       runOnJS(onDrag?.(true));
//     },
//     onActive: (event, context) => {
//       translateX.value = context.startX + event.translationX;
//       translateY.value = context.startY + event.translationY;
//     },
//     onEnd: (event) => {
//       scale.value = withSpring(1);

//       // Check if dropped on valid position
//       const dropResult = runOnJS(
//         onDrop?.({
//           x: event.absoluteX,
//           y: event.absoluteY,
//         })
//       );

//       // Return to original position if drop failed
//       if (!dropResult) {
//         translateX.value = withSpring(0);
//         translateY.value = withSpring(0);
//       }

//       runOnJS(onDrag?.(false));
//     },
//   });

//   const animatedStyle = useAnimatedStyle(() => {
//     return {
//       transform: [
//         { translateX: translateX.value },
//         { translateY: translateY.value },
//         { scale: scale.value },
//       ],
//     };
//   });

//   const renderBlockShape = () => {
//     if (!block || !block.shape) return null;

//     return block.shape.map((row, rowIndex) => (
//       <View key={rowIndex} style={styles.row}>
//         {row.map((cell, colIndex) => (
//           <View key={colIndex} style={styles.cellContainer}>
//             {cell === 1 && (
//               <GridCell filled={true} color={block.color} size={30} />
//             )}
//           </View>
//         ))}
//       </View>
//     ));
//   };

//   return (
//     <PanGestureHandler onGestureEvent={gestureHandler}>
//       <Animated.View style={[styles.container, style, animatedStyle]}>
//         {renderBlockShape()}
//       </Animated.View>
//     </PanGestureHandler>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   row: {
//     flexDirection: "row",
//   },
//   cellContainer: {
//     width: 30,
//     height: 30,
//     alignItems: "center",
//     justifyContent: "center",
//   },
// });

// export default GameBlock;

import React from "react";
import { View, StyleSheet } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from "react-native-reanimated";

import { useTheme } from "../../theme/ThemeContext";
import GridCell from "./GridCell";

const GameBlock = ({ block, onDrag, onDrop, style }) => {
  const { theme } = useTheme();
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const startPosition = useSharedValue({ x: 0, y: 0 });

  // Create the pan gesture using the modern Gesture API
  const panGesture = Gesture.Pan()
    .onBegin(() => {
      // Store the starting position
      startPosition.value = {
        x: translateX.value,
        y: translateY.value,
      };
      scale.value = withSpring(1.1);

      // Notify parent component about drag start
      if (onDrag) {
        runOnJS(onDrag)(true);
      }
    })
    .onUpdate((event) => {
      // Update position based on gesture
      translateX.value = startPosition.value.x + event.translationX;
      translateY.value = startPosition.value.y + event.translationY;
    })
    .onEnd((event) => {
      // Reset scale
      scale.value = withSpring(1);

      // Handle drop
      let dropSuccessful = false;

      if (onDrop) {
        // Call onDrop with absolute coordinates
        const dropData = {
          x: event.absoluteX,
          y: event.absoluteY,
          translationX: event.translationX,
          translationY: event.translationY,
        };

        try {
          dropSuccessful = runOnJS(onDrop)(dropData);
        } catch (error) {
          console.log("Drop handler error:", error);
          dropSuccessful = false;
        }
      }

      // Return to original position if drop failed
      if (!dropSuccessful) {
        translateX.value = withSpring(0, {
          damping: 15,
          stiffness: 150,
        });
        translateY.value = withSpring(0, {
          damping: 15,
          stiffness: 150,
        });
      }

      // Notify parent component about drag end
      if (onDrag) {
        runOnJS(onDrag)(false);
      }
    })
    .onFinalize(() => {
      // Ensure scale is reset even if gesture was cancelled
      scale.value = withSpring(1);

      if (onDrag) {
        runOnJS(onDrag)(false);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
      zIndex: scale.value > 1 ? 1000 : 1, // Bring to front when dragging
    };
  }, []);

  const renderBlockShape = () => {
    if (!block || !block.shape) return null;

    return block.shape.map((row, rowIndex) => (
      <View key={`row-${rowIndex}`} style={styles.row}>
        {row.map((cell, colIndex) => (
          <View
            key={`cell-${rowIndex}-${colIndex}`}
            style={styles.cellContainer}
          >
            {cell === 1 && (
              <GridCell
                filled={true}
                color={block.color}
                size={30}
                isHighlighted={scale.value > 1} // Highlight when dragging
              />
            )}
          </View>
        ))}
      </View>
    ));
  };

  // Don't render if block is invalid
  if (!block || !block.shape) {
    return null;
  }

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, style, animatedStyle]}>
        {renderBlockShape()}
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
  },
  row: {
    flexDirection: "row",
  },
  cellContainer: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default GameBlock;

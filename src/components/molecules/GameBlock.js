// import React from "react";
// import { View, StyleSheet } from "react-native";
// import { Gesture, GestureDetector } from "react-native-gesture-handler";
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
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
//   const startPosition = useSharedValue({ x: 0, y: 0 });

//   // Create the pan gesture using the modern Gesture API
//   const panGesture = Gesture.Pan()
//     .onBegin(() => {
//       // Store the starting position
//       startPosition.value = {
//         x: translateX.value,
//         y: translateY.value,
//       };
//       scale.value = withSpring(1.1);

//       // Notify parent component about drag start
//       if (onDrag) {
//         runOnJS(onDrag)(true);
//       }
//     })
//     .onUpdate((event) => {
//       // Update position based on gesture
//       translateX.value = startPosition.value.x + event.translationX;
//       translateY.value = startPosition.value.y + event.translationY;
//     })
//     .onEnd((event) => {
//       // Reset scale
//       scale.value = withSpring(1);

//       // Handle drop
//       let dropSuccessful = false;

//       if (onDrop) {
//         // Call onDrop with absolute coordinates
//         const dropData = {
//           x: event.absoluteX,
//           y: event.absoluteY,
//           translationX: event.translationX,
//           translationY: event.translationY,
//         };

//         try {
//           dropSuccessful = runOnJS(onDrop)(dropData);
//         } catch (error) {
//           console.log("Drop handler error:", error);
//           dropSuccessful = false;
//         }
//       }

//       // Return to original position if drop failed
//       if (!dropSuccessful) {
//         translateX.value = withSpring(0, {
//           damping: 15,
//           stiffness: 150,
//         });
//         translateY.value = withSpring(0, {
//           damping: 15,
//           stiffness: 150,
//         });
//       }

//       // Notify parent component about drag end
//       if (onDrag) {
//         runOnJS(onDrag)(false);
//       }
//     })
//     .onFinalize(() => {
//       // Ensure scale is reset even if gesture was cancelled
//       scale.value = withSpring(1);

//       if (onDrag) {
//         runOnJS(onDrag)(false);
//       }
//     });

//   const animatedStyle = useAnimatedStyle(() => {
//     return {
//       transform: [
//         { translateX: translateX.value },
//         { translateY: translateY.value },
//         { scale: scale.value },
//       ],
//       zIndex: scale.value > 1 ? 1000 : 1, // Bring to front when dragging
//     };
//   }, []);

//   const renderBlockShape = () => {
//     if (!block || !block.shape) return null;

//     return block.shape.map((row, rowIndex) => (
//       <View key={`row-${rowIndex}`} style={styles.row}>
//         {row.map((cell, colIndex) => (
//           <View
//             key={`cell-${rowIndex}-${colIndex}`}
//             style={styles.cellContainer}
//           >
//             {cell === 1 && (
//               <GridCell
//                 filled={true}
//                 color={block.color}
//                 size={30}
//                 isHighlighted={scale.value > 1} // Highlight when dragging
//               />
//             )}
//           </View>
//         ))}
//       </View>
//     ));
//   };

//   // Don't render if block is invalid
//   if (!block || !block.shape) {
//     return null;
//   }

//   return (
//     <GestureDetector gesture={panGesture}>
//       <Animated.View style={[styles.container, style, animatedStyle]}>
//         {renderBlockShape()}
//       </Animated.View>
//     </GestureDetector>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 5,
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
import React, { useState, useRef, useCallback } from "react";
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

const GameBlock = ({ block, onDrag, onDrop, onPreview, style, blockIndex }) => {
  const { theme } = useTheme();
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const startPosition = useSharedValue({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const blockRef = useRef(null);
  const [blockLayout, setBlockLayout] = useState(null);

  // Throttle preview updates to improve performance
  const lastPreviewUpdate = useRef(0);
  const PREVIEW_THROTTLE = 50; // ms

  // Optimized preview update with throttling
  const updatePreview = useCallback(
    (event) => {
      const now = Date.now();
      if (now - lastPreviewUpdate.current < PREVIEW_THROTTLE) {
        return; // Skip update if too soon
      }
      lastPreviewUpdate.current = now;

      if (onPreview && blockLayout && isDragging) {
        const dropData = {
          x: event.absoluteX,
          y: event.absoluteY,
          blockIndex,
          block,
        };

        onPreview(dropData, true);
      }
    },
    [onPreview, blockLayout, isDragging, blockIndex, block]
  );

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      startPosition.value = {
        x: translateX.value,
        y: translateY.value,
      };
      scale.value = withSpring(1.1);

      runOnJS(setIsDragging)(true);

      if (onDrag) {
        runOnJS(onDrag)(true, blockIndex);
      }
    })
    .onUpdate((event) => {
      translateX.value = startPosition.value.x + event.translationX;
      translateY.value = startPosition.value.y + event.translationY;

      // Throttled preview update
      runOnJS(updatePreview)(event);
    })
    .onEnd((event) => {
      scale.value = withSpring(1);
      runOnJS(setIsDragging)(false);

      // Clear preview immediately
      if (onPreview) {
        runOnJS(onPreview)(null, false);
      }

      let dropSuccessful = false;

      if (onDrop) {
        const dropData = {
          x: event.absoluteX,
          y: event.absoluteY,
          blockIndex,
          block,
        };

        try {
          dropSuccessful = runOnJS(onDrop)(dropData);
        } catch (error) {
          console.log("Drop handler error:", error);
          dropSuccessful = false;
        }
      }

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

      if (onDrag) {
        runOnJS(onDrag)(false, blockIndex);
      }
    })
    .onFinalize(() => {
      scale.value = withSpring(1);
      runOnJS(setIsDragging)(false);

      if (onPreview) {
        runOnJS(onPreview)(null, false);
      }

      if (onDrag) {
        runOnJS(onDrag)(false, blockIndex);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
      zIndex: scale.value > 1 ? 1000 : 1,
    };
  }, []);

  const handleLayout = useCallback((event) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    setBlockLayout({ x, y, width, height });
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
                isHighlighted={scale.value > 1}
              />
            )}
          </View>
        ))}
      </View>
    ));
  };

  if (!block || !block.shape) {
    return null;
  }

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        ref={blockRef}
        style={[styles.container, style, animatedStyle]}
        onLayout={handleLayout}
      >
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

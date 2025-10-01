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

import React, { useState, useRef } from "react";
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

  // Ref to store the component's layout for coordinate calculations
  const blockRef = useRef(null);
  const [blockLayout, setBlockLayout] = useState(null);

  // Handle preview updates during drag
  const updatePreview = (event) => {
    if (onPreview && blockLayout) {
      // Calculate the block's position relative to the game board
      const dropData = {
        x: event.absoluteX,
        y: event.absoluteY,
        translationX: event.translationX,
        translationY: event.translationY,
        blockIndex,
        block,
        blockLayout,
      };

      onPreview(dropData, isDragging);
    }
  };

  // Create the pan gesture using the modern Gesture API
  const panGesture = Gesture.Pan()
    .onBegin(() => {
      // Store the starting position
      startPosition.value = {
        x: translateX.value,
        y: translateY.value,
      };
      scale.value = withSpring(1.1);

      // Update dragging state
      runOnJS(setIsDragging)(true);

      // Notify parent component about drag start
      if (onDrag) {
        runOnJS(onDrag)(true, blockIndex);
      }
    })
    .onUpdate((event) => {
      // Update position based on gesture
      translateX.value = startPosition.value.x + event.translationX;
      translateY.value = startPosition.value.y + event.translationY;

      // Update preview position during drag
      runOnJS(updatePreview)(event);
    })
    .onEnd((event) => {
      // Reset scale
      scale.value = withSpring(1);

      // Update dragging state
      runOnJS(setIsDragging)(false);

      // Clear preview
      if (onPreview) {
        runOnJS(onPreview)(null, false);
      }

      // Handle drop
      let dropSuccessful = false;

      if (onDrop) {
        // Call onDrop with comprehensive data
        const dropData = {
          x: event.absoluteX,
          y: event.absoluteY,
          translationX: event.translationX,
          translationY: event.translationY,
          blockIndex,
          block,
          blockLayout,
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
        runOnJS(onDrag)(false, blockIndex);
      }
    })
    .onFinalize(() => {
      // Ensure scale is reset and dragging state is cleared
      scale.value = withSpring(1);
      runOnJS(setIsDragging)(false);

      // Clear preview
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

  const handleLayout = (event) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    setBlockLayout({ x, y, width, height });
  };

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

  // Don't render if block is invalid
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
